// @ts-check
import { defineConfig } from 'astro/config';

// SITE_URL is set per environment (see docs/YAYIN.md). It feeds canonical URLs.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  trailingSlash: 'always',
  build: { format: 'directory' },
  // Keep scripts as files so the Content-Security-Policy can stay script-src 'self'.
  vite: { build: { assetsInlineLimit: 0 } },
});
