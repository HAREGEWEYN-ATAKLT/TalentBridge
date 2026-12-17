# Engineering Working Agreement

## Team Collaboration

TalentBridge is built by a small, collaborative three-member team:

- **Member 1 (CEO):** Product coordination, business validation, and later Flutter mobile client.
- **Member 2 (Tech Lead):** Backend API, database schema, security, and architecture.
- **Member 3 (Design/UX & Frontend):** UX design and React + Vite web application.

Anyone may inspect, review, or help unblock another area, while respecting agreed module boundaries and PR review rules.

## Workflow & Quality Standards

1. **Branching:** Always branch from `dev` using lowercase kebab-case (`feature/*`, `fix/*`, `docs/*`, `chore/*`). Never commit directly to `main` or `dev`.
2. **Commits:** Use Conventional Commits (`<type>(<scope>): <description>`). Keep commits focused and free of secrets or build artifacts.
3. **Pull Requests:** Feature PRs target `dev`; release PRs target `main` from `dev`. Require at least one approval, resolved conversations, and passing CI.
4. **Definition of Done:**
   - Code passes `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build`.
   - New behavior is covered by unit/integration tests.
   - Documentation and `.env.example` are updated if configuration or API behavior changed.
   - Reported test results reflect actual executed runs only.
