# AGENTS.md

## Project
- `apps/api` — FastAPI + SQLModel: routes in `app/routers`, DB session in `app/database.py`, env in `app/config.py`.
- `/health` must stay dependency-free: it is the smoke test, and CI runs without a database.
- `apps/web` — Next.js with Feature-Sliced Design in `src` (enforced by steiger).
- `apps/web/src/shared/api` — generated client, never edit by hand: `mise run web:sdk`.

## Commands
All commands are listed in [README.md](README.md). Full run before push: `mise run check`.
Background dev servers: `mise daemons start api` / `mise daemons start web`.

## Commits
Conventional Commits only: `feat:`, `fix:`, `chore:`, `docs:`, `ci:`, `test:`, ...

## Debugging
Fix the root cause, not the symptom. Prefer correcting the source of a bug over patching downstream effects.
