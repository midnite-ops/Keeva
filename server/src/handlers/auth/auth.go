package handlers

import (
	"fmt"
	"net/http"
)

func Register(response http.ResponseWriter, request *http.Request) {
	fmt.Println("Register hit!")
}
