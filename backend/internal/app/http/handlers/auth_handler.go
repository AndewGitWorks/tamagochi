package http

import (
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"strings"
	"time"

	"github.com/AndewGitWorks/tamagochi/backend/internal/domain/users"
	"github.com/AndewGitWorks/tamagochi/backend/internal/platform/security"
)

const maxRequestBodySize = 16 << 10

const RefreshCookieName = "refresh_token"

type AuthCookieConfig struct {
	Secure   bool
	SameSite http.SameSite
}

type AuthHandler struct {
	auth    *users.AuthService
	cookies AuthCookieConfig
}

func NewAuthHandler(auth *users.AuthService, configs ...AuthCookieConfig) *AuthHandler {
	config := AuthCookieConfig{SameSite: http.SameSiteLaxMode}
	if len(configs) > 0 {
		config = configs[0]
		if config.SameSite == 0 {
			config.SameSite = http.SameSiteLaxMode
		}
	}
	return &AuthHandler{auth: auth, cookies: config}
}

func (h *AuthHandler) Register(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Cache-Control", "no-store")
	var input users.RegisterInput
	if !decodeJSON(w, r, &input) {
		return
	}
	pair, err := h.auth.Register(r.Context(), input)
	if err != nil {
		writeAuthError(w, err)
		return
	}
	h.writeSession(w, r, http.StatusCreated, pair)
}

func HealthCheck(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, http.StatusOK, "healthed")
}

func (h *AuthHandler) Login(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Cache-Control", "no-store")
	var input users.LoginInput
	if !decodeJSON(w, r, &input) {
		return
	}
	pair, err := h.auth.Login(r.Context(), input)
	if err != nil {
		writeAuthError(w, err)
		return
	}
	h.writeSession(w, r, http.StatusOK, pair)
}

func (h *AuthHandler) Refresh(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Cache-Control", "no-store")
	token, ok := refreshToken(r)
	if !ok {
		h.clearSession(w, r)
		writeAuthError(w, security.ErrInvalidToken)
		return
	}
	pair, err := h.auth.Refresh(r.Context(), token)
	if err != nil {
		if errors.Is(err, security.ErrInvalidToken) {
			h.clearSession(w, r)
		}
		writeAuthError(w, err)
		return
	}
	h.writeSession(w, r, http.StatusOK, pair)
}

func (h *AuthHandler) Logout(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Cache-Control", "no-store")
	if token, ok := refreshToken(r); ok {
		if err := h.auth.Logout(r.Context(), token); err != nil {
			writeAuthError(w, err)
			return
		}
	}
	h.clearSession(w, r)
	w.WriteHeader(http.StatusNoContent)
}

func refreshToken(r *http.Request) (string, bool) {
	if cookie, err := r.Cookie(RefreshCookieName); err == nil && cookie.Value != "" {
		return cookie.Value, true
	}
	// Previously issued tokens can still be refreshed by API tools using Bearer.
	return bearerToken(r.Header.Get("Authorization"))
}

func (h *AuthHandler) sessionCookie(r *http.Request) *http.Cookie {
	return &http.Cookie{Name: RefreshCookieName, Path: "/api/v1", HttpOnly: true,
		Secure: h.cookies.Secure || r.TLS != nil, SameSite: h.cookies.SameSite}
}

func (h *AuthHandler) writeSession(w http.ResponseWriter, r *http.Request, status int, pair users.TokenPair) {
	expires, _ := time.Parse(time.RFC3339, pair.RefreshExpiresAt)
	cookie := h.sessionCookie(r)
	cookie.Value, cookie.Expires = pair.RefreshToken, expires
	cookie.MaxAge = int(time.Until(expires).Seconds())
	if cookie.MaxAge < 1 {
		cookie.MaxAge = 1
	}
	http.SetCookie(w, cookie)
	// The access JWT is available to the caller for its chosen client storage.
	// The refresh JWT is sent only as an HttpOnly cookie, never in JSON.
	writeJSON(w, status, struct {
		AccessToken      string `json:"access_token"`
		TokenType        string `json:"token_type"`
		AccessExpiresAt  string `json:"access_expires_at"`
		RefreshExpiresAt string `json:"refresh_expires_at"`
	}{pair.AccessToken, pair.TokenType, pair.AccessExpiresAt, pair.RefreshExpiresAt})
}

func (h *AuthHandler) clearSession(w http.ResponseWriter, r *http.Request) {
	cookie := h.sessionCookie(r)
	cookie.MaxAge = -1
	cookie.Expires = time.Unix(1, 0)
	http.SetCookie(w, cookie)
}

func decodeJSON(w http.ResponseWriter, r *http.Request, target any) bool {
	r.Body = http.MaxBytesReader(w, r.Body, maxRequestBodySize)
	decoder := json.NewDecoder(r.Body)
	decoder.DisallowUnknownFields()
	if err := decoder.Decode(target); err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]string{"error": "invalid_request", "message": "request body must be valid JSON"})
		return false
	}
	if err := decoder.Decode(new(any)); err != io.EOF {
		writeJSON(w, http.StatusBadRequest, map[string]string{"error": "invalid_request", "message": "request body must contain one JSON value"})
		return false
	}
	return true
}

func bearerToken(value string) (string, bool) {
	parts := strings.Fields(value)
	returnToken := len(parts) == 2 && strings.EqualFold(parts[0], "Bearer") && parts[1] != ""
	if !returnToken {
		return "", false
	}
	return parts[1], true
}

func writeAuthError(w http.ResponseWriter, err error) {
	switch {
	case errors.Is(err, users.ErrValidation):
		writeJSON(w, http.StatusBadRequest, map[string]string{"error": "invalid_request", "message": err.Error()})
	case errors.Is(err, users.ErrLoginTaken), errors.Is(err, users.ErrUserConflict):
		writeJSON(w, http.StatusConflict, map[string]string{"error": "login_taken", "message": err.Error()})
	case errors.Is(err, users.ErrInvalidCredentials), errors.Is(err, security.ErrInvalidToken):
		w.Header().Set("WWW-Authenticate", `Bearer realm="tamagochi-api"`)
		writeJSON(w, http.StatusUnauthorized, map[string]string{"error": "authentication_error", "message": err.Error()})
	default:
		writeJSON(w, http.StatusInternalServerError, map[string]string{"error": "internal_error", "message": "an unexpected error occurred"})
	}
}

func writeJSON(w http.ResponseWriter, status int, value any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(value)
}
