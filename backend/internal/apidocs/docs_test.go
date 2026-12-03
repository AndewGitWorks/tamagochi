package apidocs_test

import (
	"bufio"
	"mime"
	"net/http"
	"net/http/httptest"
	"os"
	"regexp"
	"strings"
	"testing"

	"github.com/AndewGitWorks/tamagochi/backend/internal/app/http/routes"
)

func TestSwaggerAssetsAndAPICoexist(t *testing.T) {
	router := routes.NewRouter(nil)
	for _, tc := range []struct{ path, mediaType, contains string }{
		{"/swagger/", "text/html", "Tamagochi API"},
		{"/swagger/swagger-ui.css", "text/css", ".swagger-ui"},
		{"/swagger/swagger-ui-bundle.js", "javascript", "SwaggerUIBundle"},
		{"/swagger/swagger-initializer.js", "javascript", "withCredentials: true"},
		{"/openapi.yaml", "application/yaml", "openapi: 3.0.3"},
		{"/api/v1/health", "application/json", "healthed"},
	} {
		t.Run(tc.path, func(t *testing.T) {
			res := httptest.NewRecorder()
			router.ServeHTTP(res, httptest.NewRequest(http.MethodGet, tc.path, nil))
			mediaType, _, err := mime.ParseMediaType(res.Header().Get("Content-Type"))
			if res.Code != http.StatusOK || err != nil || !strings.Contains(mediaType, tc.mediaType) || !strings.Contains(res.Body.String(), tc.contains) {
				t.Fatalf("%s: status=%d type=%q", tc.path, res.Code, mediaType)
			}
		})
	}
}

// Keep the hand-written contract complete when API routes are added or renamed.
// The YAML layout is canonical (two-space indentation) and separately validated
// with an OpenAPI validator; no runtime YAML dependency is needed by the server.
func TestSpecificationCoversRegisteredOperations(t *testing.T) {
	source, err := os.ReadFile("../app/http/routes/router.go")
	if err != nil {
		t.Fatal(err)
	}
	routePattern := regexp.MustCompile(`api\.HandleFunc\("([A-Z]+) ([^"]+)"`)
	registered := map[string]bool{}
	for _, match := range routePattern.FindAllStringSubmatch(string(source), -1) {
		registered[match[1]+" "+match[2]] = true
	}
	spec, err := os.Open("openapi.yaml")
	if err != nil {
		t.Fatal(err)
	}
	defer spec.Close()
	documented := map[string]bool{}
	inPaths := false
	path := ""
	methods := map[string]bool{"get": true, "post": true, "put": true, "delete": true, "patch": true, "head": true, "options": true}
	scanner := bufio.NewScanner(spec)
	for scanner.Scan() {
		line := scanner.Text()
		if line == "paths:" {
			inPaths = true
			continue
		}
		if !inPaths {
			continue
		}
		if line != "" && !strings.HasPrefix(line, " ") {
			break
		}
		if strings.HasPrefix(line, "  /") {
			path = strings.TrimSuffix(strings.TrimSpace(line), ":")
			continue
		}
		if strings.HasPrefix(line, "    ") && !strings.HasPrefix(line, "     ") {
			method := strings.TrimSuffix(strings.TrimSpace(line), ":")
			if methods[method] {
				documented[strings.ToUpper(method)+" "+path] = true
			}
		}
	}
	if err := scanner.Err(); err != nil {
		t.Fatal(err)
	}
	if len(registered) == 0 {
		t.Fatal("no registered API operations found")
	}
	for route := range registered {
		if !documented[route] {
			t.Errorf("missing OpenAPI operation: %s", route)
		}
	}
	for route := range documented {
		if !registered[route] {
			t.Errorf("OpenAPI operation has no route: %s", route)
		}
	}
}
