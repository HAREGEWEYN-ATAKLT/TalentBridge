# Backend Architecture

The TalentBridge backend (`apps/api`) is a **modular monolith** built on Node.js 22, TypeScript (ESM), and Express 5.

## Design Principles

1. **Application vs. Server Separation:**
   - `src/app.ts` exports `createApp()` which configures middleware, `/api/v1` routes, 404 handling, and centralized error handling without binding to a port. This allows Supertest integration tests to exercise the full HTTP stack in-memory.
   - `src/server.ts` loads `.env` (`dotenv/config`), validates environment variables, binds the HTTP server, and handles `SIGINT`/`SIGTERM` graceful shutdown.

2. **Modular Monolith Boundaries:**
   - Business features live under `src/modules/<feature>/`.
   - Standard module files: `<module>.routes.ts`, `<module>.controller.ts`, `<module>.service.ts`, `<module>.schemas.ts`, and `index.ts`.
   - Controllers handle HTTP transport only; services own business rules and (from Milestone 2) Prisma operations.
   - Cross-module communication uses direct in-process service calls through public module exports (`index.ts`), never reaching into another module's internal files.

3. **Request Pipeline:**
   - `helmet()` security headers (`x-powered-by` disabled).
   - `cors()` with explicit origin list parsed from `CORS_ORIGIN`.
   - `express.json({ limit: '100kb' })` for bounded JSON parsing.
   - `pino-http` structured request logging with sensitive header/field redaction.
   - Versioned API router mounted at `/api/v1`.
   - `notFoundHandler` converting unmatched routes to `404 NotFoundError`.
   - `createErrorHandler(logger)` mapping `AppError`, `ZodError`, malformed JSON `SyntaxError`, and unexpected errors to consistent JSON responses.

4. **Health Semantics (Milestone 1):**
   - `GET /api/v1/health`: `200 OK` service metadata.
   - `GET /api/v1/health/live`: `200 OK` process liveness.
   - `GET /api/v1/health/ready`: `503 Service Unavailable` (`database: 'not_configured'`) until Milestone 2 wires the PostgreSQL `SELECT 1` readiness check.
