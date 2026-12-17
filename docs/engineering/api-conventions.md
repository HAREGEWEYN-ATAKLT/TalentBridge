# API Conventions

## Base Path & Versioning

All REST endpoints are mounted under `/api/v1` (e.g., `/api/v1/health`).

## Content Type

- Requests and responses use `application/json`.
- JSON body size is limited to `100kb` by default.

## Error Response Format

All error responses follow a consistent JSON envelope:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Request validation failed",
    "details": [
      {
        "path": "email",
        "message": "Invalid email"
      }
    ]
  }
}
```

Standard error codes currently implemented:

| HTTP Status | Error Code | Meaning |
|---|---|---|
| `400` | `BAD_REQUEST` | Invalid request semantics |
| `400` | `VALIDATION_ERROR` | Zod schema validation failure |
| `400` | `INVALID_JSON` | Malformed JSON body |
| `401` | `UNAUTHORIZED` | Missing or invalid authentication |
| `403` | `FORBIDDEN` | Authenticated user lacks permission |
| `404` | `NOT_FOUND` | Route or resource not found |
| `409` | `CONFLICT` | Resource state conflict |
| `422` | `VALIDATION_ERROR` | Domain/semantic validation error |
| `500` | `INTERNAL_SERVER_ERROR` | Unexpected server error (details omitted) |

## Health Endpoints

- `GET /api/v1/health` — Service metadata (`200 OK`)
- `GET /api/v1/health/live` — Liveness probe (`200 OK`)
- `GET /api/v1/health/ready` — Readiness probe (`503` in Milestone 1 until database check is added in Milestone 2)
