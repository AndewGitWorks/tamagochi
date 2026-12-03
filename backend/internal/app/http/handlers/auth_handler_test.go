package http_test

import (
	"bytes"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/AndewGitWorks/tamagochi/backend/internal/app/http/routes"
	"github.com/AndewGitWorks/tamagochi/backend/internal/domain/users"
)

func TestAuthRoutes(t *testing.T) {
	service := users.NewAuthService(users.AuthConfig{
		Store: users.NewMemoryStore(), JWTSecret: []byte("another-long-test-secret-that-is-at-least-32-characters"), Issuer: "test-api",
	})
	router := routes.NewRouter(service)

	register := request(router, http.MethodPost, "/api/v1/register", `{"login":"sasha","name":"Sasha","surname":"Rossi","email":"sasha@example.com","phone_number":"+15551234567","password":"correct-horse-battery-staple"}`, "")
	if register.Code != http.StatusCreated {
		t.Fatalf("register status: %d; body: %s", register.Code, register.Body.String())
	}

	login := request(router, http.MethodPost, "/api/v1/login", `{"login":"sasha","password":"correct-horse-battery-staple"}`, "")
	if login.Code != http.StatusOK {
		t.Fatalf("login status: %d; body: %s", login.Code, login.Body.String())
	}
	var tokens users.TokenPair
	if err := json.Unmarshal(login.Body.Bytes(), &tokens); err != nil {
		t.Fatal(err)
	}

	cookies := login.Result().Cookies()
	if len(cookies) != 1 || cookies[0].Name != "refresh_token" || !cookies[0].HttpOnly || cookies[0].SameSite != http.SameSiteLaxMode || cookies[0].Path != "/api/v1" || cookies[0].MaxAge <= 0 {
		t.Fatalf("invalid refresh cookie: %+v", cookies)
	}
	if tokens.AccessToken == "" || tokens.RefreshToken != "" || bytes.Contains(login.Body.Bytes(), []byte(`"refresh_token"`)) {
		t.Fatalf("access JWT must be in JSON and refresh JWT only in cookie: %s", login.Body.String())
	}
	if login.Header().Get("Cache-Control") != "no-store" {
		t.Fatal("token response must not be cached")
	}
	req := httptest.NewRequest(http.MethodPost, "/api/v1/refresh", nil)
	req.AddCookie(cookies[0])
	refresh := httptest.NewRecorder()
	router.ServeHTTP(refresh, req)
	if refresh.Code != http.StatusOK {
		t.Fatalf("refresh status: %d; body: %s", refresh.Code, refresh.Body.String())
	}
}

func request(router http.Handler, method, path, body, authorization string) *httptest.ResponseRecorder {
	req := httptest.NewRequest(method, path, bytes.NewBufferString(body))
	if body != "" {
		req.Header.Set("Content-Type", "application/json")
	}
	if authorization != "" {
		req.Header.Set("Authorization", authorization)
	}
	response := httptest.NewRecorder()
	router.ServeHTTP(response, req)
	return response
}

func TestRegisterRejectsInvalidRequest(t *testing.T) {
	service := users.NewAuthService(users.AuthConfig{Store: users.NewMemoryStore(), JWTSecret: []byte("another-long-test-secret-that-is-at-least-32-characters"), Issuer: "test-api"})
	router := routes.NewRouter(service)
	response := request(router, http.MethodPost, "/api/v1/register", `{"login":"ab","name":"A","surname":"B","email":"bad","phone_number":"123","password":"short"}`, "")
	if response.Code != http.StatusBadRequest {
		t.Fatalf("status: %d; body: %s", response.Code, response.Body.String())
	}
}

func TestAuthenticationRoutesRequireAPIVersionPrefix(t *testing.T) {
	service := users.NewAuthService(users.AuthConfig{Store: users.NewMemoryStore(), JWTSecret: []byte("another-long-test-secret-that-is-at-least-32-characters"), Issuer: "test-api"})
	router := routes.NewRouter(service)

	legacy := request(router, http.MethodPost, "/login", `{"login":"sasha","password":"correct-horse-battery-staple"}`, "")
	if legacy.Code != http.StatusNotFound {
		t.Fatalf("unversioned route status: %d", legacy.Code)
	}
}
