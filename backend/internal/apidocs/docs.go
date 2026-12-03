// Package apidocs serves the OpenAPI contract and a locally bundled Swagger UI.
package apidocs

import (
	"embed"
	"io/fs"
	"net/http"
)

//go:embed openapi.yaml
var specification []byte

//go:embed ui/*
var assets embed.FS

func Register(mux *http.ServeMux) {
	ui, err := fs.Sub(assets, "ui")
	if err != nil {
		panic(err) // An invalid embedded directory is a build-time configuration bug.
	}
	mux.HandleFunc("GET /openapi.yaml", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/yaml; charset=utf-8")
		w.Header().Set("X-Content-Type-Options", "nosniff")
		_, _ = w.Write(specification)
	})
	mux.Handle("GET /swagger/", http.StripPrefix("/swagger/", http.FileServer(http.FS(ui))))
}
