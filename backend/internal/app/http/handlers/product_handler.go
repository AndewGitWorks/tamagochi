package http

import (
	"encoding/json"
	"log"
	"net/http"

	"github.com/AndewGitWorks/tamagochi/backend/internal/domain/products"
	"github.com/AndewGitWorks/tamagochi/backend/internal/platform/localimages"
)

type productInput struct {
	Title          string          `json:"title"`
	Price          string          `json:"price"`
	SeriaTitle     string          `json:"seria_title"`
	Bio            string          `json:"bio"`
	Description    string          `json:"description"`
	Specifications json.RawMessage `json:"specifications"`
}

type ProductHandler struct {
	service *products.Service
	files   *localimages.Store
}

func NewProductHandler(service *products.Service, files *localimages.Store) *ProductHandler {
	return &ProductHandler{service: service, files: files}
}

func (input productInput) product(id int64) products.Product {
	return products.Product{ID: id, Title: input.Title, Price: input.Price, SeriaTitle: input.SeriaTitle,
		Bio: input.Bio, Description: input.Description, Specifications: input.Specifications}
}

func (h *ProductHandler) CreateProduct(w http.ResponseWriter, r *http.Request) {
	var input productInput
	if !decodeJSON(w, r, &input) {
		return
	}
	product, err := h.service.Create(r.Context(), input.product(0))
	respond(w, http.StatusCreated, product, err)
}

func (h *ProductHandler) UpdateProduct(w http.ResponseWriter, r *http.Request) {
	id, ok := pathID(w, r, "id")
	if !ok {
		return
	}
	var input productInput
	if !decodeJSON(w, r, &input) {
		return
	}
	product, err := h.service.Update(r.Context(), input.product(id))
	respond(w, http.StatusOK, product, err)
}

func (h *ProductHandler) GetProduct(w http.ResponseWriter, r *http.Request) {
	id, ok := pathID(w, r, "id")
	if !ok {
		return
	}
	product, err := h.service.Get(r.Context(), id)
	respond(w, http.StatusOK, product, err)
}

func (h *ProductHandler) ListProducts(w http.ResponseWriter, r *http.Request) {
	limit, offset, ok := pagination(w, r)
	if !ok {
		return
	}
	result, err := h.service.List(r.Context(), limit, offset)
	respond(w, http.StatusOK, result, err)
}

func (h *ProductHandler) DeleteProduct(w http.ResponseWriter, r *http.Request) {
	id, ok := pathID(w, r, "id")
	if !ok {
		return
	}
	if err := h.service.Delete(r.Context(), id); err != nil {
		writeCRUDError(w, err)
		return
	}
	if h.files != nil {
		if err := h.files.DeleteProduct(id); err != nil {
			log.Printf("clean up images for deleted product %d: %v", id, err)
		}
	}
	w.WriteHeader(http.StatusNoContent)
}
