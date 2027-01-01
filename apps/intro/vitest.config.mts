import { defineConfig } from 'vite-plus';
import mdx from '@mdx-js/rollup';
import path from 'node:path';

export default defineConfig({
  plugins: [mdx()],
  resolve: { alias: { '@': path.resolve(import.meta.dirname) } },
  test: {
    environment: 'node',
    include: ['tests/**/*.test.{ts,mjs}'],
    setupFiles: ['tests/setup.ts']
  }
});
