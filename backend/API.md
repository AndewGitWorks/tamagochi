# Backend: local product images and browser authentication

The API prefix is `/api/v1`. Run the API from the repository root with
`make run-backend`, or from `backend/` with `go run ./cmd/api`.
Image metadata keeps its existing database model; apply the numbered migrations
before running the API against a new database.

## Swagger UI and local startup

Start Docker Desktop, copy `.env.example` to `.env` if it does not exist, and
set a `JWT_SECRET` containing at least 32 characters. From the repository root:

```sh
make run-local
```

This starts PostgreSQL, waits for readiness, offers to apply pending migrations,
and runs the backend. Answer `y` to apply migrations. Existing migrated data is
preserved. To run the steps separately, use `make migrate-up`, then
`make run-backend`. `make migrate-version` shows the applied version.

- Swagger UI: http://localhost:8080/swagger/
- OpenAPI specification: http://localhost:8080/openapi.yaml
- Liveness endpoint: http://localhost:8080/api/v1/health

Swagger covers every registered API operation and includes schemas, request
examples, response types, error responses, pagination and authorization. The
versioned UI assets and specification are embedded in the backend executable;
there is no runtime CDN or application-client dependency.

In Swagger, execute **POST /register** or **POST /login**, then copy
`access_token` from the response into **Authorize → AccessToken**, without the
`Bearer` prefix. The browser handles the HttpOnly refresh cookie automatically
on this same origin. Image uploads and catalog writes require a user with the
`ADMIN` role; registration always creates a `USER`.

Migration files and rollback notes are documented in `migrations/MIGRATIONS.md`.

## Product images

Image bytes are stored on disk, while PostgreSQL keeps the existing image ID,
product ID, `storage_key`, sort order and creation time.

```text
images/
  7/
    1f6d28b8-28b5-4cd6-9ea7-02e5764d5ef2.png
  8/
    592cf569-28df-420f-8812-faa480902098.jpg
```

`images/` is at the repository root by default, including when starting from
`backend/`. Override it with `IMAGES_DIR=/absolute/path/to/images`.
Keep this directory on persistent storage and include it in backups alongside
the database. Uploaded files are excluded from Git.

| Method | Endpoint | Behavior |
| --- | --- | --- |
| POST | `/products/{productID}/images` | Admin upload, `multipart/form-data` |
| GET | `/products/{productID}/images` | Public metadata list, including image URLs; supports `limit` and `offset` |
| GET | `/products/{productID}/images/{id}` | Public image bytes with the image content type |
| PUT | `/products/{productID}/images/{id}` | Admin reorder using JSON `{"sort_order": 2}` |
| DELETE | `/products/{productID}/images/{id}` | Admin delete of metadata and the local file |

Upload exactly one file in the **`file`** form field. `sort_order` is optional
and defaults to zero. Accepted formats are JPEG, PNG and GIF, up to **10 MiB**,
with dimensions up to 10,000 pixels per side. Format and extension are determined
from the image contents. The supplied filename is ignored; the server generates
a UUID v4. Clients cannot set `storage_key` through the API.

```sh
curl -X POST http://localhost:8080/api/v1/products/7/images \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -F 'file=@/absolute/path/to/photo.png' \
  -F 'sort_order=0'
```

The response is `201 Created`, with a `Location` header and JSON:

```json
{
  "id": 12,
  "product_id": 7,
  "storage_key": "7/1f6d28b8-28b5-4cd6-9ea7-02e5764d5ef2.png",
  "sort_order": 0,
  "created_at": "2026-11-30T10:00:00Z",
  "url": "/api/v1/products/7/images/12"
}
```

Use `url` on the API origin to retrieve or display the image. The image GET
endpoint now returns binary content instead of the previous metadata JSON;
metadata is available from the list endpoint. Missing files and images belonging
to another product return `404`. Unsupported images return `415`, oversize
uploads `413`, and malformed multipart requests `400`.

Failed database inserts remove the newly saved file. Deleting a product removes
its image directory after the database deletion succeeds. File cleanup failures
are logged so they can be retried operationally. Existing metadata-only records
do not contain image bytes to migrate; upload their actual files through POST.

## Authentication contract

`POST /register`, `POST /login`, and `POST /refresh` return the **access JWT** in
JSON and the **refresh JWT** in an HttpOnly `refresh_token` cookie:

```json
{
  "access_token": "<access JWT>",
  "token_type": "Bearer",
  "access_expires_at": "2026-11-30T10:15:00Z",
  "refresh_expires_at": "2026-12-30T10:00:00Z"
}
```

The response is marked `Cache-Control: no-store`. The refresh token is no longer
included in JSON. The cookie is host-only, has path `/api/v1`, and defaults to
`SameSite=Lax`. It is `Secure` on HTTPS requests or when explicitly configured.

1. Log in with the existing JSON body `{"login":"...","password":"..."}`.
2. The caller stores `access_token` in its chosen browser storage or memory and
   supplies it as `Authorization: Bearer <access JWT>` on protected requests.
3. To refresh, POST to `/api/v1/refresh` with the browser cookie. The server
   rotates the single-use refresh token and returns a new access JWT.
4. POST to `/api/v1/logout` to revoke that refresh session and expire the cookie.
   Logout is idempotent. Existing access JWTs remain valid until their expiry.

The backend cannot write to JavaScript `localStorage` or `sessionStorage`.
Cross-origin browser requests for login, registration, refresh and logout must
enable credentials (Fetch `credentials: 'include'`, or Axios
`withCredentials: true`) so the browser accepts and sends the cookie. The client
must read the access JWT from JSON; it must no longer expect a refresh JWT there.
No client-side files were changed in this implementation.

Previously issued refresh JWTs are still accepted in a Bearer header by
`/refresh` and `/logout` for compatibility with API tools. When a refresh cookie
is present, it takes precedence. Access tokens on protected endpoints continue
to use Bearer headers, not cookies.

Example using a cookie jar:

```sh
curl -c /tmp/tamagochi-cookies.txt \
  -H 'Content-Type: application/json' \
  -d '{"login":"your-login","password":"your-password"}' \
  http://localhost:8080/api/v1/login

curl -b /tmp/tamagochi-cookies.txt -c /tmp/tamagochi-cookies.txt \
  -X POST http://localhost:8080/api/v1/refresh

curl -b /tmp/tamagochi-cookies.txt -c /tmp/tamagochi-cookies.txt \
  -X POST http://localhost:8080/api/v1/logout
```

## Backend configuration

Add these optional values to the existing root `.env` or shell environment:

| Variable | Default | Purpose |
| --- | --- | --- |
| `IMAGES_DIR` | Repository-root `images/` | Persistent image directory |
| `AUTH_COOKIE_SECURE` | `false` | Set `true` for HTTPS deployments, including TLS-terminating proxies |
| `AUTH_COOKIE_SAMESITE` | `lax` | `lax`, `strict` or `none`; `none` requires `AUTH_COOKIE_SECURE=true` |
| `CORS_ALLOWED_ORIGINS` | `http://localhost:5173,http://127.0.0.1:5173` | Comma-separated browser origins, including scheme and port, without paths or trailing slashes |

CORS allows credentials only for explicitly allowed origins or the API's own
origin. Cross-origin mutation requests and preflights from other origins are
rejected, rather than merely hiding their responses. Wildcard origins are not
accepted with cookies. For a deployment where the frontend and API are on
different sites, configure HTTPS, `SameSite=None`, and the exact frontend origin.

## Tests

From `backend/`:

```sh
go test ./...
go test -race ./internal/app/http/... ./internal/platform/localimages ./internal/domain/users
```

The image handler tests use a real temporary filesystem and fake metadata stores.
They cover upload/download, UUID paths, authorization, ordering, invalid images,
size limits, cleanup, and unsafe paths. Cookie tests cover rotation, replay,
logout, response privacy and credentialed CORS. PostgreSQL integration tests
require a separate, migrated test database via `TEST_DATABASE_URL`.
