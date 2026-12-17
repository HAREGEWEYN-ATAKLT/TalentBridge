# AGENTS.md — TalentBridge Engineering Rules

This document defines mandatory rules for human developers and AI coding agents working on TalentBridge.

## 1. Architecture Overview

- **Monorepo:** npm workspaces (`apps/api`, `apps/web`).
- **Backend (`apps/api`):** Modular monolith built with Node.js 22, TypeScript (ESM), and Express 5.
- **Database (Milestone 2+):** PostgreSQL with Prisma ORM 7.x (`@prisma/adapter-pg`).
- **No microservices, no event bus, no `apps/mobile` yet.**

## 2. Technology Choices

- Runtime: Node.js 22 (`>=22.0.0 <23.0.0`).
- Module system: Native ESM (`"type": "module"`, `NodeNext` module resolution, `.js` extensions on relative imports).
- Validation: Zod for environment variables and request payloads.
- Logging: Pino structured logging with sensitive-field redaction.
- Security middleware: Helmet, explicit CORS origins.
- Testing: Vitest + Supertest.

## 3. Naming Conventions

- Files and directories: `kebab-case` (e.g., `error-handler.ts`, `health.routes.ts`).
- Classes and types/interfaces: `PascalCase` (`AppError`, `ErrorResponseBody`).
- Functions and variables: `camelCase` (`createApp`, `parseEnv`).
- Constants: `UPPER_SNAKE_CASE` (`REDACT_PATHS`).
- Database tables and columns (Milestone 2+): `snake_case` via Prisma `@map` and `@@map`.

## 4. TypeScript Conventions

- Strict mode enabled (`strict: true`, `noUncheckedIndexedAccess: true`, `exactOptionalPropertyTypes: true`).
- Use `import type` for type-only imports.
- Avoid `any`; use `unknown` and narrow types safely.
- Include `.js` extensions in relative TypeScript imports for ESM `NodeNext` compatibility.

## 5. Module Boundaries

Default structure for each backend module under `apps/api/src/modules/<module>/`:

- `<module>.routes.ts`
- `<module>.controller.ts`
- `<module>.service.ts` (when business logic exists)
- `<module>.schemas.ts` (when request validation exists)
- `index.ts`

Rules:

- Controllers handle HTTP request/response mapping only.
- Services own business rules and database access.
- Controllers must never query Prisma directly.
- Do not import another module's internal repository or private helpers; use direct in-process service calls through public module exports.
- Avoid circular dependencies.
- Do not create empty placeholder folders for future modules.

## 6. Error-Handling Standards

- Throw operational errors extending `AppError` (`BadRequestError`, `UnauthorizedError`, `ForbiddenError`, `NotFoundError`, `ConflictError`, `ValidationError`).
- All errors flow to the centralized `errorHandler` middleware and return `{ error: { code, message, details? } }`.
- Never expose stack traces, SQL errors, or internal implementation details in 500 responses.

## 7. Validation Requirements

- Validate all environment variables on startup with Zod (`src/config/env.ts`).
- Validate all incoming request bodies, query parameters, and route params with Zod.

## 8. Security Rules

- Never commit `.env`, secrets, private keys, or credentials.
- Never log passwords, tokens, cookies, or `Authorization` headers.
- Always enforce both role-based authorization and resource ownership checks.
- Keep authentication error messages generic to prevent account enumeration.

## 9. Database Access Rules (Milestone 2+)

- Use a single shared Prisma 7 client instance (`@prisma/adapter-pg`).
- Use Prisma Migrate for schema changes; never use `prisma db push` in shared workflows.
- Multi-step state changes (such as application status updates + `ApplicationEvent` history) must execute inside a single database transaction.
- Never physically delete business records as normal behavior.

## 10. Testing Requirements

- Every new module, middleware, or security rule must have automated Vitest unit and/or Supertest integration tests.
- Integration tests touching the database must use an isolated test database, never production data.

## 11. Git Rules

- Never commit directly to `main` or `dev`.
- Branch from `dev` using lowercase kebab-case (`feature/*`, `fix/*`, `docs/*`, `chore/*`).
- Use Conventional Commits.
- Never force-push, reset shared branches, or commit without explicit approval when working as an agent.

## 12. Dependency Management Rules

- Use `npm` only (do not mix `yarn` or `pnpm`).
- Do not add unnecessary dependencies or unapproved frameworks.
- Keep `package-lock.json` updated and committed when dependencies change.

## 13. Documentation & Reporting Honesty

- Inspect existing files and git state before making changes.
- Document actual implemented behavior, not planned features as if they already exist.
- **Never invent test results, command outputs, or verification statuses.** If a check could not run, report `NOT RUN` or `NOT VERIFIED`.
