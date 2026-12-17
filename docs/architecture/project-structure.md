# Project Structure

TalentBridge uses an **npm workspaces** monorepo to coordinate the backend API, web frontend, documentation, and local infrastructure.

## Current Directory Layout (Milestone 1)

```text
TalentBridge/
├── apps/
│   ├── api/                        # Express 5 + TypeScript REST API (@talentbridge/api)
│   │   ├── src/
│   │   │   ├── app.ts              # Express app factory (middleware, /api/v1 router, error handling)
│   │   │   ├── server.ts           # Process entrypoint, HTTP server bind, graceful shutdown
│   │   │   ├── config/
│   │   │   │   └── env.ts          # Zod environment validation
│   │   │   ├── common/
│   │   │   │   ├── errors.ts       # AppError hierarchy
│   │   │   │   ├── middleware/
│   │   │   │   │   ├── error-handler.ts
│   │   │   │   │   └── not-found.ts
│   │   │   │   └── types/
│   │   │   │       └── api-response.ts
│   │   │   ├── infrastructure/
│   │   │   │   └── logging/
│   │   │   │       └── logger.ts   # Pino logger with redaction
│   │   │   └── modules/
│   │   │       └── health/         # Health, liveness, and readiness endpoints
│   │   ├── tests/
│   │   │   ├── unit/
│   │   │   └── integration/
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   ├── tsconfig.build.json
│   │   └── vitest.config.ts
│   └── web/                        # Web workspace placeholder (@talentbridge/web)
│       └── package.json
├── docs/
│   ├── architecture/
│   │   ├── adr/
│   │   ├── backend-architecture.md
│   │   └── project-structure.md
│   └── engineering/
│       ├── api-conventions.md
│       ├── github-branch-protection.md
│       └── working-agreement.md
├── .github/
│   ├── ISSUE_TEMPLATE/
│   ├── workflows/
│   │   └── ci.yml
│   ├── CODEOWNERS
│   └── pull_request_template.md
├── AGENTS.md
├── CONTRIBUTING.md
├── README.md
├── docker-compose.yml
├── .env.example
├── eslint.config.mjs
├── package.json
├── tsconfig.base.json
├── .editorconfig
├── .gitignore
├── .nvmrc
└── .prettierrc
```

## Planned Additions (Not Yet Created)

- `apps/api/prisma/` (Milestone 2: Prisma 7 schema, migrations, seed).
- `packages/contracts/` (OpenAPI specification exported from Zod schemas once business endpoints exist).
- `apps/web/src/` (React + Vite frontend owned primarily by Member 3).
- `apps/mobile/` (Deferred until the web MVP is working).
