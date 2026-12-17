# TalentBridge

TalentBridge is an employer-paid talent marketplace connecting technology companies with students and junior developers, initially targeting Bahir Dar.

## Problem Being Addressed

Students and junior developers in emerging tech ecosystems often struggle to find structured internships, apprenticeships, and entry-level roles, while local technology companies lack a reliable, low-friction way to discover, evaluate, and track early-career candidates.

## Product Vision

Build a focused, trustworthy talent marketplace where verified employers publish opportunities, students apply with structured profiles and project portfolios, and both sides track application progress transparently.

## Initial Target Market

- **Geography:** Bahir Dar, Ethiopia (initial launch market).
- **Supply:** University students, recent graduates, and junior software developers.
- **Demand:** Local and regional technology companies hiring interns and junior engineers.

## Core User Roles

1. **Student / Junior Developer:** Maintains a profile and projects, discovers opportunities, submits applications, and tracks application status history.
2. **Employer (Company Member):** Registers, creates a company profile, publishes opportunities (once verified), reviews applications, updates statuses, and views basic funnel metrics.
3. **Admin:** Reviews and verifies company profiles before they can publish opportunities.

## Core Prototype Workflow

The one-month web prototype will demonstrate this end-to-end workflow:

1. Employer registers.
2. Company profile is created and verified by an admin.
3. Employer creates and publishes an opportunity.
4. Student discovers and applies to the opportunity.
5. Employer reviews applications.
6. Employer changes application statuses.
7. Status history is recorded.
8. Student can see the application status and history.
9. Employer can see basic application funnel metrics.

## MVP Scope

- Monorepo with Express 5 TypeScript REST API (`/api/v1`) and React + Vite + TypeScript web application.
- PostgreSQL database managed with Prisma ORM 7.x.
- JWT access tokens + rotating opaque refresh tokens with reuse detection.
- Core entities: `User`, `RefreshToken`, `StudentProfile`, `Project`, `CompanyProfile`, `Opportunity`, `Application`, `ApplicationEvent`.
- Basic employer application funnel metrics.

## Explicitly Deferred Features

- Mobile application (`apps/mobile` Flutter client — deferred until the web MVP works).
- Placement billing and payment processing.
- Technical assessments and coding tests.
- File uploads / object storage (e.g., MinIO/S3).
- Email/push notification infrastructure.
- AI matching or resume parsing.
- Social login and self-service password reset.

## Technology Stack

- **Runtime & Package Manager:** Node.js 22, npm workspaces
- **Backend (`apps/api`):** TypeScript (ESM), Express 5, Zod, Pino, Helmet, CORS
- **Database (Milestone 2):** PostgreSQL 16, Prisma ORM 7.x (`@prisma/adapter-pg`)
- **Auth & Security (Milestone 3):** `jose` (JWT), Argon2id password hashing, rotating opaque refresh tokens
- **Testing:** Vitest, Supertest
- **Code Quality:** ESLint (flat config), Prettier, TypeScript strict mode
- **Local Infrastructure:** Docker Compose (PostgreSQL only)
- **CI:** GitHub Actions
- **Web (`apps/web`, planned):** React, Vite, TypeScript (owned primarily by Member 3)

## Architecture Overview

TalentBridge uses a **monorepo** containing a **modular monolith** backend:

- `apps/api` separates HTTP transport (`app.ts`, controllers, middleware) from process lifecycle (`server.ts`) and business logic (feature modules under `src/modules/`).
- Feature modules communicate via direct in-process service calls rather than microservices or an event bus.
- All endpoints are versioned under `/api/v1` and validated with Zod schemas.

See [docs/architecture/project-structure.md](docs/architecture/project-structure.md) and [docs/architecture/backend-architecture.md](docs/architecture/backend-architecture.md).

## Repository Structure

```text
TalentBridge/
├── apps/
│   ├── api/                 # Express 5 + TypeScript REST API
│   └── web/                 # Web workspace placeholder (React + Vite)
├── docs/
│   ├── architecture/        # Architecture docs and ADRs
│   └── engineering/         # Working agreement, API conventions, branch policy
├── .github/
│   ├── ISSUE_TEMPLATE/      # Issue templates
│   ├── workflows/           # GitHub Actions CI
│   ├── CODEOWNERS
│   └── pull_request_template.md
├── AGENTS.md                # Coding rules for developers and AI tools
├── CONTRIBUTING.md          # Setup and Git/PR workflow
├── docker-compose.yml       # Local PostgreSQL service
├── package.json             # Root npm workspaces and scripts
└── tsconfig.base.json       # Shared strict TypeScript compiler options
```

## Team Responsibilities

The team collaborates closely across boundaries; primary focus areas are:

- **Member 1 (CEO):** Product coordination, business validation, and later Flutter mobile development.
- **Member 2 (Tech Lead):** Backend API, database schema, security, and technical architecture.
- **Member 3 (Design/UX & Frontend):** UX design and React + Vite web application.

## Prerequisites

- **Node.js:** v22.x (see `.nvmrc`)
- **npm:** v10.x+
- **Docker:** Docker Desktop or Docker Engine with Compose (for local PostgreSQL)
- **Alternative:** Native PostgreSQL 16 installation if Docker is unavailable

## Installation and Local Setup

```bash
git clone git@github.com:HAREGEWEYN-ATAKLT/TalentBridge.git
cd TalentBridge
npm install
```

## Environment Configuration

Copy `.env.example` to `.env` and adjust values for your local environment:

```bash
cp .env.example .env
```

Never commit `.env` or real credentials.

## Docker / PostgreSQL Startup

Start local PostgreSQL using the Compose command supported by your Docker installation:

```bash
# Docker Compose v2 plugin
docker compose up -d

# Or legacy standalone docker-compose binary
docker-compose up -d
```

To verify PostgreSQL health:

```bash
docker compose ps
# or: docker-compose ps
```

### Native PostgreSQL Fallback

If you cannot run Docker, install PostgreSQL 16 natively, create a database named `talentbridge` with a local user, and set `DATABASE_URL` in `.env` accordingly.

## Database Commands (Planned for Milestone 2)

Prisma ORM 7.x, initial schema, migrations, and seed data will be added in **Milestone 2**. Database commands (`prisma validate`, `prisma migrate dev`, `prisma db seed`) are not yet configured in Milestone 1.

## Development Commands

Run from the repository root:

```bash
npm run dev        # Start the API in watch mode (tsx)
npm run build      # Compile TypeScript for apps/api
```

## Testing and Code-Quality Commands

```bash
npm run format:check   # Check Prettier formatting
npm run format         # Format files with Prettier
npm run lint           # Run ESLint across the repository
npm run typecheck      # Run TypeScript typechecking for apps/api
npm test               # Run Vitest unit & integration tests for apps/api
```

## Git Branching Workflow

- `main`: stable, approved release branch (releases only, from `dev`).
- `dev`: shared team integration and testing branch.
- `feature/*` (and `fix/*`, `docs/*`, `chore/*`): individual branches created from `dev`.

See [CONTRIBUTING.md](CONTRIBUTING.md) for the complete workflow.

## Commit Convention

Follow [Conventional Commits](https://www.conventionalcommits.org/):

`<type>(<scope>): <description>`

Examples: `feat(auth): implement user registration`, `fix(api): handle malformed json`, `docs(readme): update setup steps`.

## Pull Request Workflow

- Feature PRs target `dev`.
- Release PRs target `main` from `dev`.
- Every PR requires review, resolved conversations, and passing CI checks.

## Security Expectations

- Never commit secrets, tokens, or `.env` files.
- Never log passwords, tokens, cookies, or authorization headers.
- Validate all incoming payloads and environment variables with Zod.
- Enforce both role-based access control and resource ownership checks.

## Current Development Status

- **Milestone 0 (Audit):** Completed.
- **Milestone 1 (Repository Foundation):** Implemented — npm workspaces, Express 5 API skeleton, Zod env validation, Pino logging, Helmet/CORS, centralized error handling, `/api/v1/health` endpoints, Vitest + Supertest tests, Docker Compose PostgreSQL config, GitHub Actions CI, and documentation.
- **Not Yet Implemented:** Prisma schema & migrations (Milestone 2), authentication (Milestone 3), business modules & web UI (Milestone 4+).

## Future Roadmap

1. **Milestone 2:** Prisma 7.x setup, initial PostgreSQL schema, migrations, and seed data.
2. **Milestone 3:** Authentication (Argon2id, `jose` JWTs, rotating refresh tokens with reuse detection).
3. **Milestone 4:** Core business workflow (profiles, verification, opportunities, applications, history, funnel metrics) and OpenAPI contract generation.
4. **Web MVP & Flutter:** React + Vite frontend integration, followed by Flutter mobile client.
