package http_test

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"image"
	"image/png"
	"mime/multipart"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"regexp"
	"strings"
	"testing"

	"github.com/AndewGitWorks/tamagochi/backend/internal/app/http/routes"
	"github.com/AndewGitWorks/tamagochi/backend/internal/domain/products"
	"github.com/AndewGitWorks/tamagochi/backend/internal/platform/localimages"
)

type imageTestProducts struct{ products.Store }

func (*imageTestProducts) FindByID(_ context.Context, id int64) (products.Product, bool, error) {
	return products.Product{ID: id}, id == 7 || id == 8, nil
}

func (*imageTestProducts) Delete(context.Context, int64) error { return nil }

type imageTestStore struct {
	products.ImageStore
	rows      map[int64]products.Image
	createErr error
}

func (s *imageTestStore) Create(_ context.Context, image products.Image) (products.Image, error) {
	if s.createErr != nil {
		return products.Image{}, s.createErr
	}
	if err := image.Validate(); err != nil {
		return products.Image{}, err
	}
	image.ID = int64(len(s.rows) + 1)
	s.rows[image.ID] = image
	return image, nil
}

func (s *imageTestStore) FindByID(_ context.Context, id, productID int64) (products.Image, bool, error) {
	image, found := s.rows[id]
	return image, found && image.ProductID == productID, nil
}

func (s *imageTestStore) ListByProduct(_ context.Context, productID int64, _, _ int) ([]products.Image, error) {
	result := make([]products.Image, 0)
	for _, image := range s.rows {
		if image.ProductID == productID {
			result = append(result, image)
		}
	}
	return result, nil
}

func (s *imageTestStore) Update(_ context.Context, image products.Image) (products.Image, error) {
	s.rows[image.ID] = image
	return image, nil
}

func (s *imageTestStore) Delete(_ context.Context, id, _ int64) error {
	delete(s.rows, id)
	return nil
}

func imageTestRouter(t *testing.T, role string) (http.Handler, string, string, *imageTestStore) {
	t.Helper()
	auth, token, _ := crudTestAuth(t, role)
	root := t.TempDir()
	files, err := localimages.New(root)
	if err != nil {
		t.Fatal(err)
	}
	images := &imageTestStore{rows: make(map[int64]products.Image)}
	router := routes.NewRouter(auth, routes.Config{CatalogService: products.NewService(&imageTestProducts{}, images), ImageFiles: files})
	return router, token, root, images
}

func uploadRequest(t *testing.T, router http.Handler, path, token, filename string, data []byte, sortOrder string) *httptest.ResponseRecorder {
	t.Helper()
	var body bytes.Buffer
	writer := multipart.NewWriter(&body)
	part, err := writer.CreateFormFile("file", filename)
	if err != nil {
		t.Fatal(err)
	}
	if _, err := part.Write(data); err != nil {
		t.Fatal(err)
	}
	if sortOrder != "" {
		if err := writer.WriteField("sort_order", sortOrder); err != nil {
			t.Fatal(err)
		}
	}
	if err := writer.Close(); err != nil {
		t.Fatal(err)
	}
	req := httptest.NewRequest(http.MethodPost, path, &body)
	req.Header.Set("Content-Type", writer.FormDataContentType())
	if token != "" {
		req.Header.Set("Authorization", "Bearer "+token)
	}
	res := httptest.NewRecorder()
	router.ServeHTTP(res, req)
	return res
}

func pngBytes(t *testing.T) []byte {
	t.Helper()
	var data bytes.Buffer
	if err := png.Encode(&data, image.NewRGBA(image.Rect(0, 0, 2, 2))); err != nil {
		t.Fatal(err)
	}
	return data.Bytes()
}

func TestUploadListServeReorderAndDeleteProductImage(t *testing.T) {
	router, token, root, _ := imageTestRouter(t, "ADMIN")
	data := pngBytes(t)
	res := uploadRequest(t, router, "/api/v1/products/7/images", token, "../../script.html", data, "3")
	if res.Code != http.StatusCreated {
		t.Fatalf("upload: %d %s", res.Code, res.Body.String())
	}
	var uploaded struct {
		products.Image
		URL string `json:"url"`
	}
	if err := json.Unmarshal(res.Body.Bytes(), &uploaded); err != nil {
		t.Fatal(err)
	}
	pattern := regexp.MustCompile(`^7/[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\.png$`)
	if !pattern.MatchString(uploaded.StorageKey) || uploaded.SortOrder != 3 || res.Header().Get("Location") != uploaded.URL {
		t.Fatalf("unexpected metadata: %+v", uploaded)
	}
	if uploaded.URL != "/api/v1/products/7/images/1" {
		t.Fatalf("unexpected URL: %s", uploaded.URL)
	}
	onDisk, err := os.ReadFile(filepath.Join(root, uploaded.StorageKey))
	if err != nil || !bytes.Equal(onDisk, data) {
		t.Fatalf("image not saved: %v", err)
	}
	get := request(router, http.MethodGet, uploaded.URL, "", "")
	if get.Code != http.StatusOK || get.Header().Get("Content-Type") != "image/png" || !bytes.Equal(get.Body.Bytes(), data) || get.Header().Get("X-Content-Type-Options") != "nosniff" {
		t.Fatalf("serve: %d %v", get.Code, get.Header())
	}
	list := request(router, http.MethodGet, "/api/v1/products/7/images", "", "")
	if list.Code != http.StatusOK || !strings.Contains(list.Body.String(), uploaded.URL) {
		t.Fatalf("list: %d %s", list.Code, list.Body.String())
	}
	foreign := request(router, http.MethodGet, "/api/v1/products/8/images/1", "", "")
	if foreign.Code != http.StatusNotFound {
		t.Fatalf("foreign product image returned: %d", foreign.Code)
	}
	updated := request(router, http.MethodPut, uploaded.URL, `{"sort_order":2}`, "Bearer "+token)
	if updated.Code != http.StatusOK || !strings.Contains(updated.Body.String(), `"sort_order":2`) {
		t.Fatalf("reorder: %d %s", updated.Code, updated.Body.String())
	}
	unsafe := request(router, http.MethodPut, uploaded.URL, `{"sort_order":2,"storage_key":"../../.env"}`, "Bearer "+token)
	if unsafe.Code != http.StatusBadRequest {
		t.Fatalf("client storage key accepted: %d", unsafe.Code)
	}
	deleted := request(router, http.MethodDelete, uploaded.URL, "", "Bearer "+token)
	if deleted.Code != http.StatusNoContent {
		t.Fatalf("delete: %d %s", deleted.Code, deleted.Body.String())
	}
	if _, err := os.Stat(filepath.Join(root, uploaded.StorageKey)); !errors.Is(err, os.ErrNotExist) {
		t.Fatalf("file not removed: %v", err)
	}
	if get := request(router, http.MethodGet, uploaded.URL, "", ""); get.Code != http.StatusNotFound {
		t.Fatalf("deleted image accessible: %d", get.Code)
	}
}

func TestImageUploadRejectsBadInputAndUnauthorizedWrites(t *testing.T) {
	for _, tc := range []struct {
		name, role, token, product, sortOrder string
		data                                  []byte
		status                                int
	}{
		{"anonymous", "ADMIN", "", "7", "", pngBytes(t), http.StatusUnauthorized},
		{"ordinary user", "USER", "use", "7", "", pngBytes(t), http.StatusForbidden},
		{"missing product", "ADMIN", "use", "99", "", pngBytes(t), http.StatusNotFound},
		{"not an image", "ADMIN", "use", "7", "", []byte("fake image"), http.StatusUnsupportedMediaType},
		{"oversize", "ADMIN", "use", "7", "", make([]byte, localimages.MaxImageBytes+1), http.StatusRequestEntityTooLarge},
		{"negative ordering", "ADMIN", "use", "7", "-1", pngBytes(t), http.StatusBadRequest},
	} {
		t.Run(tc.name, func(t *testing.T) {
			router, token, root, store := imageTestRouter(t, tc.role)
			if tc.token == "" {
				token = ""
			}
			res := uploadRequest(t, router, "/api/v1/products/"+tc.product+"/images", token, "image.png", tc.data, tc.sortOrder)
			if res.Code != tc.status {
				t.Fatalf("status: %d body=%s", res.Code, res.Body.String())
			}
			if len(store.rows) != 0 {
				t.Fatal("invalid upload reached database")
			}
			entries, err := os.ReadDir(root)
			if err != nil || len(entries) != 0 {
				t.Fatalf("invalid upload wrote files: %v, %v", entries, err)
			}
		})
	}
	router, token, _, _ := imageTestRouter(t, "ADMIN")
	res := request(router, http.MethodPost, "/api/v1/products/7/images", `{"storage_key":"unsafe"}`, "Bearer "+token)
	if res.Code != http.StatusBadRequest {
		t.Fatalf("JSON upload accepted: %d", res.Code)
	}
}

func TestImageUploadRemovesFileWhenDatabaseFails(t *testing.T) {
	router, token, root, store := imageTestRouter(t, "ADMIN")
	store.createErr = errors.New("database unavailable")
	res := uploadRequest(t, router, "/api/v1/products/7/images", token, "image.png", pngBytes(t), "")
	if res.Code != http.StatusInternalServerError {
		t.Fatalf("status: %d", res.Code)
	}
	entries, err := os.ReadDir(filepath.Join(root, "7"))
	if err != nil || len(entries) != 0 {
		t.Fatalf("orphaned upload: %v %v", entries, err)
	}
}

func TestGetImageRejectsUnsafeLegacyKeysAndMissingFiles(t *testing.T) {
	router, _, _, store := imageTestRouter(t, "ADMIN")
	for _, key := range []string{"../../.env", "7/00000000-0000-4000-8000-000000000000.png"} {
		store.rows[1] = products.Image{ID: 1, ProductID: 7, StorageKey: key}
		res := request(router, http.MethodGet, "/api/v1/products/7/images/1", "", "")
		if res.Code != http.StatusNotFound {
			t.Fatalf("unsafe/missing key %q: %d", key, res.Code)
		}
	}
}

func TestDeletingProductRemovesItsImageDirectory(t *testing.T) {
	router, token, root, _ := imageTestRouter(t, "ADMIN")
	res := uploadRequest(t, router, "/api/v1/products/7/images", token, "image.png", pngBytes(t), "")
	if res.Code != http.StatusCreated {
		t.Fatal(res.Body.String())
	}
	deleted := request(router, http.MethodDelete, "/api/v1/products/7", "", "Bearer "+token)
	if deleted.Code != http.StatusNoContent {
		t.Fatalf("delete product: %d", deleted.Code)
	}
	if _, err := os.Stat(filepath.Join(root, "7")); !errors.Is(err, os.ErrNotExist) {
		t.Fatalf("product files not removed: %v", err)
	}
}

// A compile-time check ensures the fake continues to satisfy the database boundary.
var _ products.ImageStore = (*imageTestStore)(nil)
