# Local database migrations

The project uses `golang-migrate` through the pinned `migrate/migrate:v4.19.1`
Docker image. PostgreSQL 18 stores data in `out/pgdata`. Migration state is kept
in `public.schema_migrations`. Migration commands explicitly set
`search_path=public`: without this, a database user named `tamagochi` starts
looking for migration history inside the newly created application schema and
incorrectly attempts to apply the initial migration again.

## Start a fresh checkout

1. Copy `.env.example` to `.env`, if needed, and configure PostgreSQL credentials
   and a JWT secret with at least 32 characters.
2. Start Docker Desktop.
3. Run `make run-local` and confirm migration application with `y`.
4. Open http://localhost:8080/swagger/.

`make run-local` waits for database readiness, applies pending migrations and
starts the Go backend. To run the steps separately, use:

```sh
make env-up
make migrate-up
make migrate-version
make run-backend
```

Pending migrations are applied in numerical order. An already migrated database
is preserved; running `up` again reports no change. Never use `env-dropdown` to
apply migrations: that target removes the PostgreSQL data directory.

## Migration history

| Version | Purpose |
| --- | --- |
| `000001_test` | Historical filename for the initial `tamagochi` schema and seven resource tables; includes its matching rollback |
| `000002_init` | Historical empty migration; retained to preserve existing version numbering |
| `000003_auth_refresh_sessions` | Password hash storage and persistent refresh sessions |
| `000004_one_pending_cart_per_user` | One active cart per user, enforced by a partial unique index |
| `000005_checkout_and_payment` | Delivery address and awaiting-payment status |
| `000006_resource_indexes` | Resource-list and foreign-key indexes |
| `000007_order_delivery_address_default` | Backfills NULL delivery addresses and adds an empty-string default plus NOT NULL to match the Go order model |

## Create another migration

```sh
make migrate-create seq=describe_the_change
```

Fill in both generated `.up.sql` and `.down.sql` files. Add a new numbered
migration for schema changes; do not edit previously applied up migrations.

## Rollback and integration tests

`make migrate-down` asks for confirmation before running down migrations. Its
full rollback removes application tables and data, so test rollback only against
a separate disposable database. Forward migrations are sufficient for ordinary
startup.

Backend PostgreSQL integration tests run only when `TEST_DATABASE_URL` points to
a separate, migrated database. From `backend/`, run `go test -race ./...` with
that environment variable set. Do not point these tests at a database containing
data you want to keep.
