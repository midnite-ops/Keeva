package main

import (
    "context"
    "errors"
    "fmt"
    "log"
    "net/http"
    "os"
    "os/signal"
    "syscall"
    "time"

    "github.com/midnite-ops/keeva/server/src/routes"
    "github.com/midnite-ops/keeva/server/src/utils"
    "github.com/rs/cors"
)

func main() {
    if err := runServer(); err != nil {
        log.Fatal(err)
    }
}

func runServer() error {
    // Load environment variables
    if err := utils.LoadEnv(); err != nil {
        return err
    }

    // Initialize Redis
    redisClient, err := utils.StartRedisClient()
    if err != nil {
        return err
    }

    defer redisClient.Close()

    // Initialize PostgreSQL
    pool, err := utils.PoolDB()
    if err != nil {
        return err
    }

    defer pool.Close()

    // Initialize routes
    router := routes.Routes(redisClient, pool)

    // CORS
    handler := cors.New(cors.Options{
        AllowedOrigins: []string{
            "http://localhost:5173",
            "https://go-cal.vercel.app",
        },
        AllowedMethods: []string{
            "GET", "POST", "PUT", "DELETE", "OPTIONS",
        },
        AllowedHeaders: []string{
            "Content-Type", "Authorization",
        },
        AllowCredentials: true,
    }).Handler(router)

    // HTTP server
    port := utils.PORT

    server := &http.Server{
        Addr:              port,
        Handler:           handler,
        ReadHeaderTimeout: 5 * time.Second,
        ReadTimeout:       15 * time.Second,
		WriteTimeout:      30 * time.Second,
		IdleTimeout:       60 * time.Second,
    }

    var interuptSignal os.Signal

    if utils.ENVIRONMENT == "production" {
    	interuptSignal = syscall.SIGINT
    } else {
    	interuptSignal = os.Interrupt
    }

    // Listen for termination signals
    ctx, stop := signal.NotifyContext(
        context.Background(),
        interuptSignal,
        syscall.SIGTERM,
    )

    defer stop()

    serverErr := make(chan error, 1)

    go func() {
        fmt.Printf("Server is running on port %s\n", port)

        err := server.ListenAndServe()

        if err != nil && !errors.Is(err, http.ErrServerClosed) {
            serverErr <- err
        }
    }()

    // Wait for shutdown signal or server error
    select {
    case err := <- serverErr:
        return err

    case <- ctx.Done():
        log.Println("Shutdown signal received...")
    }

    // Graceful shutdown
    shutdownCtx, cancel := context.WithTimeout(
        context.Background(),
        10 * time.Second,
    )

    defer cancel()

    if err := server.Shutdown(shutdownCtx); err != nil {
        log.Println("Graceful shutdown failed:", err)

        if closeErr := server.Close(); closeErr != nil {
            return fmt.Errorf("server shutdown failed: %w", closeErr)
        }

        return err
    }

    log.Println("HTTP server stopped successfully")

    return nil
}