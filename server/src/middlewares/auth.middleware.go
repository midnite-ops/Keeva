package middlewares

import (
	"net/http"
	"log"
	"github.com/go-chi/chi/v5"
)

func Auth (next http.Handler) http.Handler {
	return http.HandlerFunc(func(response http.ResponseWriter, request *http.Request) {
		log.Printf("hehe")
	})
}
