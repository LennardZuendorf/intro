import { cloudflare } from '@cloudflare/vite-plugin';
import mdx from '@mdx-js/rollup';
import tailwindcss from '@tailwindcss/vite';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import react from '@vitejs/plugin-react';
import { nitro } from 'nitro/vite';
import path from 'node:path';
import { defineConfig } from 'vite-plus';
import { hideDrafts } from './plugins/hide-drafts';

// One site, two hosts: `pnpm build` makes the Vercel (or plain Node) build, `pnpm build:cloudflare` the Worker.
const onCloudflare = process.env.DEPLOY_TARGET === 'cloudflare';

export default defineConfig(({ command }) => {
  const showDrafts = command === 'serve' || process.env.SHOW_UNPUBLISHED === '1';
  return {
    server: { port: 3000 },
    resolve: { alias: { '@': path.resolve(import.meta.dirname) } },
    define: {
      // fixed at build time: a Worker has no build environment to read later
      'process.env.SHOW_UNPUBLISHED': JSON.stringify(process.env.SHOW_UNPUBLISHED ?? ''),
      __ON_VERCEL__: JSON.stringify(Boolean(process.env.VERCEL))
    },
    plugins: [
      ...(onCloudflare ? [cloudflare({ viteEnvironment: { name: 'ssr' } })] : []),
      ...(showDrafts ? [] : [hideDrafts()]),
      mdx(),
      tailwindcss(),
      tanstackStart({
        srcDirectory: 'app',
        // keeps *.server.ts out of the browser in every folder, not only in app/
        importProtection: { include: ['app/**', 'components/**', 'lib/**', 'content/**'] },
        pages: ['/', '/de', '/legal', '/de/legal'].map((page) => ({ path: page })),
        prerender: {
          enabled: true,
          crawlLinks: true,
          filter: ({ path }) => !path.includes('#'),
          autoStaticPathsDiscovery: false,
          // Vercel answers /de from de/index.html, Cloudflare from de.html (it adds a slash to the former)
          autoSubfolderIndex: !onCloudflare
        }
      }),
      ...(onCloudflare ? [] : [nitro()]),
      react()
    ]
  };
});
