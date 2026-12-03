# Bundled Swagger UI

The JavaScript and CSS in `ui/` come from Swagger UI **v5.36.0**:
https://github.com/swagger-api/swagger-ui/releases/tag/v5.36.0

They are bundled into the Go executable. The UI requires no CDN, Node.js
runtime, or changes to the application client. The upstream Apache 2.0 license
is included as `ui/LICENSE`.

`index.html` and `swagger-initializer.js` are this project's integration files.
When upgrading the upstream assets, replace the bundle, stylesheet and license
together, update the version here, then run backend tests and check `/swagger/`.
