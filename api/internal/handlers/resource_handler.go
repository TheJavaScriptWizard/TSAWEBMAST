package handlers

import (
	"encoding/json"
	"fmt"
	"net/http"
	"time"

	"github.com/aethercreek/api/internal/models"
	"github.com/aethercreek/api/internal/repositories"
	"github.com/go-chi/chi/v5"
	"github.com/redis/go-redis/v9"
)

type ResourceHandler struct {
	Repo  *repositories.ResourceRepository
	Redis *redis.Client
}

func NewResourceHandler(repo *repositories.ResourceRepository, redisClient *redis.Client) *ResourceHandler {
	return &ResourceHandler{
		Repo:  repo,
		Redis: redisClient,
	}
}

func (h *ResourceHandler) GetResources(w http.ResponseWriter, r *http.Request) {
	search := r.URL.Query().Get("search")
	category := r.URL.Query().Get("category")

	cacheKey := "resources:" + search + ":" + category
	if h.Redis != nil {
		val, err := h.Redis.Get(r.Context(), cacheKey).Result()
		if err == nil {
			w.Header().Set("Content-Type", "application/json")
			w.Header().Set("X-Cache", "HIT")
			w.Write([]byte(val))
			return
		}
	}

	resources, err := h.Repo.GetAll(r.Context(), search, category)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	if resources == nil {
		resources = []models.Resource{}
	}

	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("X-Cache", "MISS")
	jsonBytes, err := json.Marshal(resources)
	if err == nil && h.Redis != nil {
		h.Redis.Set(r.Context(), cacheKey, jsonBytes, 5*time.Minute)
	}

	w.Write(jsonBytes)
}

func (h *ResourceHandler) CreateResource(w http.ResponseWriter, r *http.Request) {
	var input models.ResourceInput
	if err := json.NewDecoder(r.Body).Decode(&input); err != nil {
		http.Error(w, "Invalid request payload", http.StatusBadRequest)
		return
	}

	if input.Name == "" || input.Category == "" {
		http.Error(w, "Name and Category are required", http.StatusBadRequest)
		return
	}

	resource, err := h.Repo.Create(r.Context(), input)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	if h.Redis != nil {
		keys := h.Redis.Keys(r.Context(), "resources:*").Val()
		if len(keys) > 0 {
			h.Redis.Del(r.Context(), keys...)
		}
	}

	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusCreated)
	json.Marshal(resource)
	json.NewEncoder(w).Encode(resource)
}

func (h *ResourceHandler) GetResourceByID(w http.ResponseWriter, r *http.Request) {
	idStr := chi.URLParam(r, "id")
	var id int
	fmt.Sscanf(idStr, "%d", &id)

	cacheKey := fmt.Sprintf("resource:%d", id)
	if h.Redis != nil {
		val, err := h.Redis.Get(r.Context(), cacheKey).Result()
		if err == nil {
			w.Header().Set("Content-Type", "application/json")
			w.Header().Set("X-Cache", "HIT")
			w.Write([]byte(val))
			return
		}
	}

	resource, err := h.Repo.GetResourceByID(r.Context(), id)
	if err != nil {
		http.Error(w, "Resource not found", http.StatusNotFound)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("X-Cache", "MISS")
	jsonBytes, err := json.Marshal(resource)
	if err == nil && h.Redis != nil {
		h.Redis.Set(r.Context(), cacheKey, jsonBytes, 5*time.Minute)
	}

	w.Write(jsonBytes)
}

func (h *ResourceHandler) GetEvents(w http.ResponseWriter, r *http.Request) {
	cacheKey := "events:upcoming"
	if h.Redis != nil {
		val, err := h.Redis.Get(r.Context(), cacheKey).Result()
		if err == nil {
			w.Header().Set("Content-Type", "application/json")
			w.Header().Set("X-Cache", "HIT")
			w.Write([]byte(val))
			return
		}
	}

	events, err := h.Repo.GetEvents(r.Context())
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("X-Cache", "MISS")
	jsonBytes, err := json.Marshal(events)
	if err == nil && h.Redis != nil {
		h.Redis.Set(r.Context(), cacheKey, jsonBytes, 5*time.Minute)
	}

	w.Write(jsonBytes)
}

func (h *ResourceHandler) MatchVolunteer(w http.ResponseWriter, r *http.Request) {
	var input struct {
		Skills []string `json:"skills"`
	}
	if err := json.NewDecoder(r.Body).Decode(&input); err != nil {
		http.Error(w, "Invalid request payload", http.StatusBadRequest)
		return
	}

	resources, err := h.Repo.MatchVolunteer(r.Context(), input.Skills)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(resources)
}
