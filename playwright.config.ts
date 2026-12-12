import fs from 'node:fs';
import { defineConfig, devices } from '@playwright/test';

const PORT = Number(process.env.E2E_PORT ?? 3211);
// Second server: a plain production build (no preview env), where unpublished projects stay hidden.
const PROD_PORT = Number(process.env.E2E_PROD_PORT ?? 3212);
// Use a preinstalled Chromium when one is provided (CI images, sandboxes); otherwise Playwright's own.
const preinstalled = process.env.PW_CHROMIUM_PATH ?? '/opt/pw-browsers/chromium';
const executablePath = fs.existsSync(preinstalled) ? preinstalled : undefined;

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  reporter: 'list',
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: 'off',
    ...devices['Desktop Chrome'],
    launchOptions: { executablePath }
  },
  // Specs named *.prod.spec.ts run against the production server, all others against the preview one.
  projects: [
    { name: 'preview', testIgnore: /\.prod\.spec\.ts$/ },
    {
      name: 'production',
      testMatch: /\.prod\.spec\.ts$/,
      use: { baseURL: `http://localhost:${PROD_PORT}` }
    }
  ],
  webServer: [
    {
      // Production build, preview environment so unpublished projects are reachable too.
      command: `VERCEL_ENV=preview pnpm build && VERCEL_ENV=preview pnpm start -p ${PORT}`,
      url: `http://localhost:${PORT}`,
      reuseExistingServer: !process.env.CI,
      timeout: 300_000
    },
    {
      command: `NEXT_DIST_DIR=.next-prod pnpm build && NEXT_DIST_DIR=.next-prod pnpm start -p ${PROD_PORT}`,
      url: `http://localhost:${PROD_PORT}`,
      reuseExistingServer: !process.env.CI,
      timeout: 300_000
    }
  ]
});
