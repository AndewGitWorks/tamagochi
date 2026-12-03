package http

import (
	"errors"
	"fmt"
	"log"
	"mime"
	"mime/multipart"
	"net/http"
	"os"
	"path/filepath"
	"strconv"

	"github.com/AndewGitWorks/tamagochi/backend/internal/domain"
	"github.com/AndewGitWorks/tamagochi/backend/internal/domain/products"
	"github.com/AndewGitWorks/tamagochi/backend/internal/platform/localimages"
)

type imageResponse struct {
	products.Image
	URL string `json:"url"`
}

func imageView(image products.Image) imageResponse {
	return imageResponse{Image: image, URL: fmt.Sprintf("/api/v1/products/%d/images/%d", image.ProductID, image.ID)}
}

func (h *ProductHandler) CreateImage(w http.ResponseWriter, r *http.Request) {
	productID, ok := pathID(w, r, "productID")
	if !ok {
		return
	}
	if _, err := h.service.Get(r.Context(), productID); err != nil {
		writeCRUDError(w, err)
		return
	}
	if h.files == nil {
		writeJSON(w, http.StatusServiceUnavailable, map[string]string{"error": "image storage is not configured"})
		return
	}
	// The extra MiB allows for multipart headers and the small sort_order field.
	r.Body = http.MaxBytesReader(w, r.Body, localimages.MaxImageBytes+(1<<20))
	if err := r.ParseMultipartForm(1 << 20); err != nil {
		if r.MultipartForm != nil {
			_ = r.MultipartForm.RemoveAll()
		}
		var tooLarge *http.MaxBytesError
		if errors.As(err, &tooLarge) || errors.Is(err, multipart.ErrMessageTooLarge) {
			writeImageError(w, localimages.ErrTooLarge)
		} else {
			writeJSON(w, http.StatusBadRequest, map[string]string{"error": "request must be valid multipart/form-data"})
		}
		return
	}
	defer r.MultipartForm.RemoveAll()
	if len(r.MultipartForm.File) != 1 || len(r.MultipartForm.File["file"]) != 1 {
		writeJSON(w, http.StatusBadRequest, map[string]string{"error": "upload exactly one image in the file field"})
		return
	}
	sortOrder := 0
	for key, values := range r.MultipartForm.Value {
		if key != "sort_order" || len(values) != 1 {
			writeCRUDError(w, domain.ErrValidation)
			return
		}
		var err error
		sortOrder, err = strconv.Atoi(values[0])
		if err != nil || sortOrder < 0 {
			writeCRUDError(w, domain.ErrValidation)
			return
		}
	}
	upload, err := r.MultipartForm.File["file"][0].Open()
	if err != nil {
		writeCRUDError(w, err)
		return
	}
	defer upload.Close()
	key, err := h.files.Save(productID, upload)
	if err != nil {
		writeImageError(w, err)
		return
	}
	image, err := h.service.CreateImage(r.Context(), products.Image{ProductID: productID, StorageKey: key, SortOrder: sortOrder})
	if err != nil {
		h.removeImageFile(productID, key)
		writeCRUDError(w, err)
		return
	}
	view := imageView(image)
	w.Header().Set("Location", view.URL)
	writeJSON(w, http.StatusCreated, view)
}

// GetImage returns the bytes, so its URL can be used directly in an img element.
func (h *ProductHandler) GetImage(w http.ResponseWriter, r *http.Request) {
	productID, ok := pathID(w, r, "productID")
	if !ok {
		return
	}
	id, ok := pathID(w, r, "id")
	if !ok {
		return
	}
	image, err := h.service.GetImage(r.Context(), productID, id)
	if err != nil {
		writeCRUDError(w, err)
		return
	}
	if h.files == nil {
		writeJSON(w, http.StatusServiceUnavailable, map[string]string{"error": "image storage is not configured"})
		return
	}
	file, err := h.files.Open(productID, image.StorageKey)
	if errors.Is(err, os.ErrNotExist) || errors.Is(err, localimages.ErrInvalidKey) {
		writeCRUDError(w, domain.ErrNotFound)
		return
	}
	if err != nil {
		writeCRUDError(w, err)
		return
	}
	defer file.Close()
	info, err := file.Stat()
	if err != nil {
		writeCRUDError(w, err)
		return
	}
	w.Header().Set("Content-Type", mime.TypeByExtension(filepath.Ext(file.Name())))
	w.Header().Set("X-Content-Type-Options", "nosniff")
	http.ServeContent(w, r, filepath.Base(file.Name()), info.ModTime(), file)
}

func (h *ProductHandler) ListImages(w http.ResponseWriter, r *http.Request) {
	productID, ok := pathID(w, r, "productID")
	if !ok {
		return
	}
	limit, offset, ok := pagination(w, r)
	if !ok {
		return
	}
	images, err := h.service.ListImages(r.Context(), productID, limit, offset)
	if err != nil {
		writeCRUDError(w, err)
		return
	}
	result := make([]imageResponse, 0, len(images))
	for _, image := range images {
		result = append(result, imageView(image))
	}
	writeJSON(w, http.StatusOK, result)
}

// UpdateImage changes ordering only. Storage keys are always server-generated.
func (h *ProductHandler) UpdateImage(w http.ResponseWriter, r *http.Request) {
	productID, ok := pathID(w, r, "productID")
	if !ok {
		return
	}
	id, ok := pathID(w, r, "id")
	if !ok {
		return
	}
	var input struct {
		SortOrder *int `json:"sort_order"`
	}
	if !decodeJSON(w, r, &input) {
		return
	}
	if input.SortOrder == nil || *input.SortOrder < 0 {
		writeCRUDError(w, domain.ErrValidation)
		return
	}
	image, err := h.service.GetImage(r.Context(), productID, id)
	if err != nil {
		writeCRUDError(w, err)
		return
	}
	image.SortOrder = *input.SortOrder
	image, err = h.service.UpdateImage(r.Context(), image)
	respond(w, http.StatusOK, imageView(image), err)
}

func (h *ProductHandler) DeleteImage(w http.ResponseWriter, r *http.Request) {
	productID, ok := pathID(w, r, "productID")
	if !ok {
		return
	}
	id, ok := pathID(w, r, "id")
	if !ok {
		return
	}
	image, err := h.service.GetImage(r.Context(), productID, id)
	if err != nil {
		writeCRUDError(w, err)
		return
	}
	if err := h.service.DeleteImage(r.Context(), productID, id); err != nil {
		writeCRUDError(w, err)
		return
	}
	if h.files != nil {
		h.removeImageFile(productID, image.StorageKey)
	}
	w.WriteHeader(http.StatusNoContent)
}

func (h *ProductHandler) removeImageFile(productID int64, key string) {
	if err := h.files.Delete(productID, key); err != nil {
		log.Printf("clean up image for product %d: %v", productID, err)
	}
}

func writeImageError(w http.ResponseWriter, err error) {
	var tooLarge *http.MaxBytesError
	switch {
	case errors.Is(err, localimages.ErrTooLarge), errors.As(err, &tooLarge):
		writeJSON(w, http.StatusRequestEntityTooLarge, map[string]string{"error": "image must be no larger than 10 MiB"})
	case errors.Is(err, localimages.ErrInvalidImage):
		writeJSON(w, http.StatusUnsupportedMediaType, map[string]string{"error": err.Error()})
	default:
		writeCRUDError(w, err)
	}
}
