import { defineConfig } from 'cf/config';

/** The Cloudflare Worker: a second copy of the site at <name>.<account>.workers.dev, next to Vercel. */
export default defineConfig({
  worker: {
    name: 'zuendorf-me',
    entrypoint: './app/server.ts',
    compatibilityDate: '2026-12-31',
    observability: { enabled: true }
  }
});
