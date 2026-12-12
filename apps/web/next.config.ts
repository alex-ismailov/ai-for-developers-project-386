import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/shared/i18n/request.ts');

const nextConfig: NextConfig = {
  // `mise run check` runs `web:smoke` and `web:e2e` concurrently; both run
  // `next build`. A separate dist dir keeps their builds from locking the
  // same `.next/` directory.
  distDir: process.env.NEXT_DIST_DIR ?? '.next',
};

export default withNextIntl(nextConfig);
