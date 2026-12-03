package http_test

import (
	"context"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"
	"time"

	apphttp "github.com/AndewGitWorks/tamagochi/backend/internal/app/http/handlers"
	"github.com/AndewGitWorks/tamagochi/backend/internal/app/http/routes"
	"github.com/AndewGitWorks/tamagochi/backend/internal/domain/users"
)

const registerBody = `{"login":"sasha","name":"Sasha","surname":"Rossi","email":"sasha@example.com","phone_number":"+15551234567","password":"correct-horse-battery-staple"}`

func cookieRequest(router http.Handler, method, path string, cookie *http.Cookie, origin string) *httptest.ResponseRecorder {
	req := httptest.NewRequest(method, path, nil)
	if cookie != nil {
		req.AddCookie(cookie)
	}
	if origin != "" {
		req.Header.Set("Origin", origin)
	}
	res := httptest.NewRecorder()
	router.ServeHTTP(res, req)
	return res
}

func authService() *users.AuthService {
	return users.NewAuthService(users.AuthConfig{Store: users.NewMemoryStore(), JWTSecret: []byte("another-long-test-secret-that-is-at-least-32-characters"), Issuer: "test-api"})
}

func TestCookieRefreshRotationLogoutAndReplay(t *testing.T) {
	auth := authService()
	router := routes.NewRouter(auth)
	registered := request(router, http.MethodPost, "/api/v1/register", registerBody, "")
	if registered.Code != http.StatusCreated {
		t.Fatalf("register: %s", registered.Body.String())
	}
	initialCookie := registered.Result().Cookies()[0]
	refreshed := cookieRequest(router, http.MethodPost, "/api/v1/refresh", initialCookie, "")
	if refreshed.Code != http.StatusOK {
		t.Fatalf("refresh: %d %s", refreshed.Code, refreshed.Body.String())
	}
	rotatedCookie := refreshed.Result().Cookies()[0]
	if rotatedCookie.Value == initialCookie.Value {
		t.Fatal("refresh cookie was not rotated")
	}
	var body map[string]string
	if err := json.Unmarshal(refreshed.Body.Bytes(), &body); err != nil {
		t.Fatal(err)
	}
	if body["access_token"] == "" || body["refresh_token"] != "" {
		t.Fatal("unexpected token response")
	}
	if _, present := body["refresh_token"]; present {
		t.Fatal("refresh token leaked to JavaScript")
	}
	if _, err := auth.AuthenticateAccess(context.Background(), body["access_token"]); err != nil {
		t.Fatalf("returned access JWT is invalid: %v", err)
	}
	replay := cookieRequest(router, http.MethodPost, "/api/v1/refresh", initialCookie, "")
	if replay.Code != http.StatusUnauthorized {
		t.Fatalf("reused refresh accepted: %d", replay.Code)
	}
	loggedOut := cookieRequest(router, http.MethodPost, "/api/v1/logout", rotatedCookie, "")
	if loggedOut.Code != http.StatusNoContent {
		t.Fatalf("logout: %d", loggedOut.Code)
	}
	deleted := loggedOut.Result().Cookies()[0]
	if deleted.MaxAge != -1 || deleted.Path != initialCookie.Path || !deleted.HttpOnly || !deleted.Expires.Before(time.Now()) {
		t.Fatalf("cookie not cleared correctly: %+v", deleted)
	}
	afterLogout := cookieRequest(router, http.MethodPost, "/api/v1/refresh", rotatedCookie, "")
	if afterLogout.Code != http.StatusUnauthorized {
		t.Fatalf("revoked refresh accepted: %d", afterLogout.Code)
	}
	for _, cookie := range []*http.Cookie{nil, rotatedCookie, {Name: "refresh_token", Value: "expired-or-invalid"}} {
		res := cookieRequest(router, http.MethodPost, "/api/v1/logout", cookie, "")
		if res.Code != http.StatusNoContent {
			t.Fatalf("logout must be idempotent: %d", res.Code)
		}
	}
}

func TestRefreshWithoutSessionClearsCookieAndRejects(t *testing.T) {
	router := routes.NewRouter(authService())
	for _, cookie := range []*http.Cookie{nil, {Name: "refresh_token", Value: "invalid"}} {
		res := cookieRequest(router, http.MethodPost, "/api/v1/refresh", cookie, "")
		if res.Code != http.StatusUnauthorized || res.Header().Get("Cache-Control") != "no-store" {
			t.Fatalf("invalid refresh: %d %s", res.Code, res.Body.String())
		}
		if cookies := res.Result().Cookies(); len(cookies) != 1 || cookies[0].MaxAge != -1 {
			t.Fatal("invalid session cookie not cleared")
		}
	}
}

func TestSecureCookiesAndBearerRefreshCompatibility(t *testing.T) {
	auth := authService()
	router := routes.NewRouter(auth, routes.Config{AuthCookies: apphttp.AuthCookieConfig{Secure: true, SameSite: http.SameSiteNoneMode}})
	registered := request(router, http.MethodPost, "/api/v1/register", registerBody, "")
	if registered.Code != http.StatusCreated {
		t.Fatal(registered.Body.String())
	}
	cookie := registered.Result().Cookies()[0]
	if !cookie.Secure || !cookie.HttpOnly || cookie.SameSite != http.SameSiteNoneMode || cookie.Domain != "" {
		t.Fatalf("invalid production cookie: %+v", cookie)
	}
	res := request(router, http.MethodPost, "/api/v1/refresh", "", "Bearer "+cookie.Value)
	if res.Code != http.StatusOK {
		t.Fatalf("bearer refresh compatibility: %d", res.Code)
	}
}

func TestCookieRequestsRejectForeignOriginAndAllowCredentialedCORS(t *testing.T) {
	router := routes.NewRouter(authService(), routes.Config{AllowedOrigins: []string{"https://shop.example"}})
	registered := request(router, http.MethodPost, "/api/v1/register", registerBody, "")
	cookie := registered.Result().Cookies()[0]
	foreign := cookieRequest(router, http.MethodPost, "/api/v1/refresh", cookie, "https://evil.example")
	if foreign.Code != http.StatusForbidden || foreign.Header().Get("Access-Control-Allow-Origin") != "" {
		t.Fatalf("foreign origin accepted: %d", foreign.Code)
	}
	allowed := cookieRequest(router, http.MethodPost, "/api/v1/refresh", cookie, "https://shop.example")
	if allowed.Code != http.StatusOK || allowed.Header().Get("Access-Control-Allow-Origin") != "https://shop.example" || allowed.Header().Get("Access-Control-Allow-Credentials") != "true" {
		t.Fatalf("credentialed request failed: %d %v", allowed.Code, allowed.Header())
	}
	req := httptest.NewRequest(http.MethodOptions, "/api/v1/login", nil)
	req.Header.Set("Origin", "https://shop.example")
	req.Header.Set("Access-Control-Request-Method", "POST")
	req.Header.Set("Access-Control-Request-Headers", "content-type")
	preflight := httptest.NewRecorder()
	router.ServeHTTP(preflight, req)
	if preflight.Code != http.StatusNoContent || preflight.Header().Get("Access-Control-Allow-Credentials") != "true" || preflight.Header().Get("Vary") != "Origin" {
		t.Fatalf("preflight: %d %v", preflight.Code, preflight.Header())
	}
}

func TestFailedLoginDoesNotIssueCookie(t *testing.T) {
	router := routes.NewRouter(authService())
	res := request(router, http.MethodPost, "/api/v1/login", `{"login":"missing","password":"wrong"}`, "")
	if res.Code != http.StatusUnauthorized || len(res.Result().Cookies()) != 0 {
		t.Fatalf("failed login: %d %v", res.Code, res.Header())
	}
}

func TestHTTPSAutomaticallyUsesSecureCookie(t *testing.T) {
	router := routes.NewRouter(authService())
	registered := request(router, http.MethodPost, "/api/v1/register", registerBody, "")
	req := httptest.NewRequest(http.MethodPost, "https://api.example/api/v1/refresh", nil)
	req.AddCookie(registered.Result().Cookies()[0])
	req.Header.Set("Origin", "https://api.example")
	res := httptest.NewRecorder()
	router.ServeHTTP(res, req)
	if res.Code != http.StatusOK || !res.Result().Cookies()[0].Secure {
		t.Fatalf("HTTPS cookie is not secure: %d %v", res.Code, res.Header())
	}
}

func TestCrossSiteMutationWithoutOriginIsRejected(t *testing.T) {
	router := routes.NewRouter(authService())
	req := httptest.NewRequest(http.MethodPost, "/api/v1/logout", nil)
	req.Header.Set("Sec-Fetch-Site", "cross-site")
	res := httptest.NewRecorder()
	router.ServeHTTP(res, req)
	if res.Code != http.StatusForbidden {
		t.Fatalf("cross-site mutation accepted: %d", res.Code)
	}
}

func TestSameOriginCookiesBehindTLSProxy(t *testing.T) {
	router := routes.NewRouter(authService(), routes.Config{AuthCookies: apphttp.AuthCookieConfig{Secure: true}})
	registered := request(router, http.MethodPost, "/api/v1/register", registerBody, "")
	req := httptest.NewRequest(http.MethodPost, "http://api.example/api/v1/refresh", nil)
	req.Header.Set("Origin", "https://api.example")
	req.AddCookie(registered.Result().Cookies()[0])
	res := httptest.NewRecorder()
	router.ServeHTTP(res, req)
	if res.Code != http.StatusOK || !res.Result().Cookies()[0].Secure {
		t.Fatalf("TLS proxy origin rejected: %d %s", res.Code, res.Body.String())
	}
}
