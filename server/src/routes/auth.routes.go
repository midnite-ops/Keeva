package routes

import (
	"github.com/go-chi/chi/v5"
	"github.com/midnite-ops/keeva/server/src/controllers"
)

func AuthRoutes () chi.Router {
	router := chi.NewRouter()

	router.Post("/", controllers.Register)

	return router
}