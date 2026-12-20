package utils

import (
	"context"
	"fmt"
	"log"
	"time"

	"github.com/redis/go-redis/v9"
	"github.com/jackc/pgx/v5/pgxpool"
)

var redisClient *redis.Client

func StartRedisClient() (*redis.Client, error){

	if redisClient != nil {
		return redisClient, nil
	}

	if REDIS_URI != "" {
		opts, err := redis.ParseURL(REDIS_URI)
        if err != nil {
            return nil, fmt.Errorf("invalid redis URL: %w", err)
        }

        redisClient = redis.NewClient(opts)
	} else {
		redisClient = redis.NewClient(&redis.Options{
			Addr: REDIS_URI,
			Username: REDIS_USERNAME,
			Password: REDIS_PASSWORD,
			DB: 0,
		})
	}

	ctx, cancel := context.WithTimeout(context.Background(), 5 * time.Second)
    defer cancel()

    if err := redisClient.Ping(ctx).Err(); err != nil {
        redisClient.Close()
        return nil, fmt.Errorf("redis connection failed: %w", err)
    }

    log.Println("✅ Redis Connected")

    return redisClient, nil
}

func PoolDB() (*pgxpool.Pool, error) {
    ctx, cancel := context.WithTimeout(
        context.Background(),
        5*time.Second,
    )

    defer cancel()

    pool, err := pgxpool.New(ctx, DB_URL)
    if err != nil {
        return nil, err
    }

    // Verify connection
    if err := pool.Ping(ctx); err != nil {
        pool.Close()
        return nil, err
    }

    log.Println("✅ DB Connected")

    return pool, nil
}
