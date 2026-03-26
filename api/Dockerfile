FROM golang:1.21-alpine AS builder

WORKDIR /app

# Install postgres and redis utilities for wait-for-it scripts if needed, though docker-compose depends_on helps
RUN apk add --no-cache gcc musl-dev

COPY go.mod go.sum ./
RUN go mod download

COPY . .
RUN CGO_ENABLED=0 GOOS=linux go build -o main ./cmd/api

FROM alpine:latest
WORKDIR /app
COPY --from=builder /app/main .

EXPOSE 8080
CMD ["./main"]
