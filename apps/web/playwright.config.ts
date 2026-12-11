import { defineConfig } from '@playwright/test';

// Separate ports from `web:dev`/`api:dev` (3000/8000) so e2e can run
// alongside them without clashing, and a separate `calendar_e2e` database so
// it never touches dev/test data.
const WEB_PORT = 3010;
const API_PORT = 8010;
const API_BASE_URL = `http://127.0.0.1:${API_PORT}`;

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: 'list',
  use: {
    baseURL: `http://127.0.0.1:${WEB_PORT}`,
  },
  webServer: [
    {
      command:
        'cd ../api && DATABASE_NAME=calendar_e2e sh -c "./scripts/ensure-database.sh && uv run alembic upgrade head && uv run python -m app.seed_cli && uv run fastapi run --port ' +
        API_PORT +
        '"',
      url: `${API_BASE_URL}/health`,
      reuseExistingServer: !process.env.CI,
      timeout: 120_000,
    },
    {
      command: `pnpm exec next build && pnpm exec next start --hostname 127.0.0.1 --port ${WEB_PORT}`,
      url: `http://127.0.0.1:${WEB_PORT}`,
      reuseExistingServer: !process.env.CI,
      timeout: 120_000,
      env: {
        API_BASE_URL,
        // Separate build output from `web:smoke`'s `.next/`, which can run
        // concurrently as part of `mise run check`.
        NEXT_DIST_DIR: '.next-e2e',
      },
    },
  ],
});
