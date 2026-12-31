import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier/flat';

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  prettier,
  { settings: { next: { rootDir: 'apps/intro' } } },
  // Replaces eslint-config-next's default ignores
  globalIgnores([
    '**/.next/**',
    '**/.next-prod/**',
    '**/out/**',
    '**/build/**',
    '**/next-env.d.ts',
    '**/public/**',
    '**/.history/**',
    '**/test-results/**',
    '**/playwright-report/**'
  ])
]);
