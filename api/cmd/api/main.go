package main

import (
	"context"
	"fmt"
	"log"
	"net/http"
	"os"
	"time"

	"github.com/aethercreek/api/internal/handlers"
	"github.com/aethercreek/api/internal/repositories"
	"github.com/go-chi/chi/v5"
	"github.com/go-chi/chi/v5/middleware"
	"github.com/go-chi/cors"
	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/redis/go-redis/v9"
)

func main() {
	dbURL := fmt.Sprintf("postgres://%s:%s@%s:%s/%s",
		os.Getenv("DB_USER"),
		os.Getenv("DB_PASS"),
		os.Getenv("DB_HOST"),
		os.Getenv("DB_PORT"),
		os.Getenv("DB_NAME"),
	)
	
	poolConfig, err := pgxpool.ParseConfig(dbURL)
	if err != nil {
		log.Fatalf("Unable to parse DB config: %v\n", err)
	}
	
	pool, err := pgxpool.NewWithConfig(context.Background(), poolConfig)
	if err != nil {
		log.Fatalf("Unable to connect to dynamic database: %v\n", err)
	}
	defer pool.Close()

	for i := 0; i < 10; i++ {
		err = pool.Ping(context.Background())
		if err == nil {
			break
		}
		log.Printf("Waiting for DB to become available... %v", err)
		time.Sleep(2 * time.Second)
	}

	redisHost := os.Getenv("REDIS_HOST")
	redisPort := os.Getenv("REDIS_PORT")
	redisClient := redis.NewClient(&redis.Options{
		Addr:     fmt.Sprintf("%s:%s", redisHost, redisPort),
		Password: "", 
		DB:       0,  
	})

	for i := 0; i < 10; i++ {
		_, err = redisClient.Ping(context.Background()).Result()
		if err == nil {
			break
		}
		log.Printf("Waiting for Redis to become available... %v", err)
		time.Sleep(2 * time.Second)
	}

	resourceRepo := repositories.NewResourceRepository(pool)
	resourceHandler := handlers.NewResourceHandler(resourceRepo, redisClient)

	r := chi.NewRouter()
	r.Use(middleware.Logger)
	r.Use(middleware.Recoverer)
	r.Use(cors.Handler(cors.Options{
		AllowedOrigins:   []string{"*"}, 
		AllowedMethods:   []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowedHeaders:   []string{"Accept", "Authorization", "Content-Type", "X-CSRF-Token"},
		ExposedHeaders:   []string{"Link"},
		AllowCredentials: true,
		MaxAge:           300, 
	}))

	r.Get("/", func(w http.ResponseWriter, r *http.Request) {
		w.Write([]byte("Satellite Beach API"))
	})

	r.Route("/resources", func(r chi.Router) {
		r.Get("/", resourceHandler.GetResources)
		r.Post("/", resourceHandler.CreateResource)
		r.Get("/{id}", resourceHandler.GetResourceByID)
	})

	r.Get("/events", resourceHandler.GetEvents)
	r.Post("/match", resourceHandler.MatchVolunteer)

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	log.Printf("Server starting on port %s", port)
	http.ListenAndServe(":"+port, r)
}
