# Календарь звонков


[![hexlet-check](https://github.com/alex-ismailov/ai-for-developers-project-386/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/alex-ismailov/ai-for-developers-project-386/actions)

Разработайте совместно с ИИ сервис для бронирования календаря

Учебный проект Хекслета: https://ru.hexlet.io/programs/ai-for-developers
Как это должно работать: https://files.hexlet.app/a/2ipc5m

## Stack

- Backend: Python, FastAPI, SQLModel, uv
- Frontend: Next.js 16, React 19, TypeScript, Tailwind 4 + daisyUI 5, next-intl
- Tooling: mise, pnpm, oxlint/oxfmt, steiger (FSD), Vitest, Ruff, hk

## Setup

```bash
git clone https://github.com/alex-ismailov/ai-for-developers-project-386.git
cd ai-for-developers-project-386
cp .env.example .env
```

## Dev Container

Development happens inside the container. In VS Code/Cursor (Dev Containers extension):

- **Reopen in Container** — open the existing container (builds on first run).
- **Rebuild and Reopen in Container** — rebuild the image and reopen.
- **Rebuild and Reopen in Container without cache** — full rebuild (no cache) and reopen.

## Run (inside the container)

```bash
mise run install        # API + web + contract deps
mise run dev:all        # API + web together, logs in one terminal
mise run api:dev        # FastAPI :8000
mise run web:dev        # Next.js :3000
mise run contract:build # compile the TypeSpec contract to OpenAPI 3 JSON
mise run web:sdk        # generate TS client from the TypeSpec-derived OpenAPI contract
mise run contract:check # fail if the committed SDK is stale vs the contract
mise run api:migrate    # apply Alembic migrations
mise run check          # all checks below
```

### GitHub CLI (`gh`)

After **Rebuild and Reopen**, if `gh auth status` is not ok:

    gh auth login    # GitHub.com
    gh auth status
    gh repo view

### SSH (git over SSH from the container)

`origin` uses SSH (`git fetch` / `pull` / `push`). Keep your key on the **host**; the Dev Container forwards the agent into the container.

On the host:

```bash
ssh-add -l                 # key already in the agent?
ssh-add ~/.ssh/<your-key>  # if not — add your key
ssh -T git@github.com      # Hi <user>! ...
```

In the container:

```bash
ssh -T git@github.com      # same Hi <user>!
```

### Checks

```bash
mise run api:lint        # Ruff lint + format check
mise run api:typecheck   # ty check
mise run api:deps        # deptry
mise run api:test        # pytest against calendar_test (migrates + reseeds first)
mise run web:lint        # oxlint + steiger + oxfmt --check
mise run web:format      # oxfmt (write)
mise run web:typecheck   # pnpm type-check
mise run web:test        # Vitest
mise run web:smoke       # build + start + GET /
mise run web:e2e         # Playwright, against a live api + web + calendar_e2e
mise run contract:check  # regenerate the SDK and fail on drift from the commit
mise run ci:lint         # jactionlint for workflows
```

- Frontend: http://localhost:3000
- API: http://localhost:8000/docs

---

<details>
<summary>Автоматические тесты Хекслета</summary>

Тесты запускаются на каждый коммит. За запуск отвечает файл `.github/workflows/hexlet-check.yml` — не удаляйте и не переименовывайте ни его, ни репозиторий.

</details>

## О Хекслете

[Хекслет](https://ru.hexlet.io/) — школа программирования: авторские программы обучения с практикой, поддержкой наставников и реальными проектами, которые остаются в резюме. Этот репозиторий — один из таких проектов.
