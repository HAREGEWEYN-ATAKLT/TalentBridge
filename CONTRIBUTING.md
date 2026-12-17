# Contributing to TalentBridge

Thank you for contributing to TalentBridge. Follow this workflow to keep the codebase clean, reviewable, and reliable.

## 1. Local Setup

### Clone the Repository

```bash
git clone git@github.com:HAREGEWEYN-ATAKLT/TalentBridge.git
cd TalentBridge
```

### Install Dependencies

Ensure you are using Node.js 22 (matching `.nvmrc`):

```bash
node -v
npm install
```

### Configure Environment

```bash
cp .env.example .env
```

Edit `.env` with local development values. Never commit `.env`.

### Start PostgreSQL

Use whichever Docker Compose command your environment supports:

```bash
docker compose up -d
# or:
docker-compose up -d
```

### Run the API

```bash
npm run dev
```

Verify the health endpoint at `http://localhost:4000/api/v1/health`.

### Run Tests and Quality Checks

```bash
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
```

## 2. Git Branching Strategy

| Branch | Purpose |
|---|---|
| `main` | Stable, approved release branch. No direct commits. |
| `dev` | Shared team integration and testing branch. No direct feature commits. |
| `feature/*` | Individual feature branches created from `dev`. |

### Branch Naming

Use lowercase kebab-case with a descriptive prefix:

- `feature/user-authentication`
- `feature/student-profile`
- `feature/opportunity-management`
- `fix/refresh-token-rotation`
- `docs/update-readme`
- `refactor/auth-module`
- `test/application-workflow`
- `chore/backend-foundation`

### Updating from `dev` and Creating a Feature Branch

```bash
git checkout dev
git pull origin dev
git checkout -b feature/your-feature-name
```

To sync an existing feature branch with `dev`:

```bash
git fetch origin
git merge origin/dev
```

## 3. Commit Conventions

Use **Conventional Commits**:

```text
<type>(<scope>): <description>
```

Supported types: `feat`, `fix`, `docs`, `test`, `refactor`, `chore`, `style`, `perf`.

Examples:

- `feat(auth): implement user registration`
- `fix(auth): prevent refresh token reuse`
- `docs(api): document authentication endpoints`
- `test(applications): add status transition tests`
- `chore(api): configure Prisma`

Commit rules:

- One logical change per commit.
- Clear and concise commit messages.
- No secrets or `.env` files.
- No generated build output (`dist/`, `coverage/`).
- No unrelated files or giant mixed commits.

## 4. Pull Request Workflow

### Pushing and Opening a PR

```bash
git push -u origin feature/your-feature-name
```

Open a Pull Request on GitHub targeting `dev` (not `main`) and fill out `.github/pull_request_template.md`:

- Use a PR title following the Conventional Commits format.
- Explain what changed and why.
- List affected modules.
- Include tests executed and actual results.
- Describe any database or API changes.
- Mention known limitations.

### Code Review and Merging

- Every PR requires at least one approval from another team member.
- All review conversations must be resolved before merging.
- All required CI checks must pass.
- Never merge a PR with failing CI or unresolved comments.
- Prefer squash-and-merge or clean merge commits per team agreement, then delete the merged feature branch:

```bash
git checkout dev
git pull origin dev
git branch -d feature/your-feature-name
```

### Releases (`dev` -> `main`)

1. Open a Release PR from `dev` targeting `main`.
2. Summarize all changes since the last release and note release verification results.
3. Obtain review approval and ensure CI passes.
4. Merge into `main`.
