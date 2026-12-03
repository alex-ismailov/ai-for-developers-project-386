# AGENTS.md

## Commands
- `mise run install` — deps API + web
- `mise run api:dev` / daemon `api` — FastAPI :8000
- `mise run web:dev` / daemon `web` — Next.js :3000
- `mise run dev:all` — API + web together, logs in one terminal
- `mise run web:sdk` — generate TS client from apps/api OpenAPI
- `mise run check` — lint + types + deptry + smoke (api + web) + workflows

## Commits
Conventional Commits only: `feat:`, `fix:`, `chore:`, `docs:`, `ci:`, `test:`, ...
