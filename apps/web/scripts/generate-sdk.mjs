import { execSync } from 'node:child_process';
import { rmSync, writeFileSync } from 'node:fs';

const spec = execSync('uv run python -c "import json; from app.main import app; print(json.dumps(app.openapi()))"', {
  encoding: 'utf8',
  cwd: '../api',
});

const tmp = 'scripts/openapi.tmp.json';
writeFileSync(tmp, spec);

try {
  execSync('pnpm exec openapi-ts', { stdio: 'inherit' });
} finally {
  rmSync(tmp, { force: true });
}
