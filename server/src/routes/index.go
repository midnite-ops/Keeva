package routes

import (
	"github.com/go-chi/chi/v5"
	"github.com/go-chi/chi/v5/middleware"
	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/redis/go-redis/v9"
)

func Routes (rdb *redis.Client, db *pgxpool.Pool) *chi.Mux {
	router := chi.NewRouter()

	router.Use(middleware.Logger)

	router.Mount("/auth", AuthRoutes())

	return router
}
