import { defineConfig } from '@hey-api/openapi-ts';

export default defineConfig({
  input: './scripts/openapi.tmp.json',
  output: 'src/shared/api',
});
