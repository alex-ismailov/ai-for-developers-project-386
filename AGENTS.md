# AGENTS.md

## Project
- `apps/api` — FastAPI + SQLModel: routes in `app/routers`, DB session in `app/database.py`, env in `app/config.py`.
- `/health` must stay dependency-free: it is the smoke test, and CI runs without a database.
- `apps/web` — Next.js with Feature-Sliced Design in `src` (enforced by steiger).
- `apps/web/src/shared/api` — generated client, never edit by hand: `mise run web:sdk`.

## Commands
All commands are listed in [README.md](README.md). Full run before push: `mise run check`.
Background dev servers: `mise daemons start api` / `mise daemons start web`.

## Branches
`feature-<n>-<slug>` or `bugfix-<n>-<slug>` (e.g. `feature-2-app-scaffold`). Only these two types.

## Commits
Conventional Commits only: `feat:`, `fix:`, `chore:`, `docs:`, `ci:`, `test:`, ...
Reference the branch number: `feat: [#2] …`.

## Debugging
Fix the root cause, not the symptom. Prefer correcting the source of a bug over patching downstream effects.

## Agent skills

### Issue tracker

Issues and specs live as GitHub issues in `alex-ismailov/ai-for-developers-project-386` (via the `gh` CLI). See `docs/agents/issue-tracker.md`.

### Triage labels

Five canonical triage roles map to the default label strings (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` at the repo root plus `docs/adr/`. See `docs/agents/domain.md`.
