import fs from 'node:fs';
import { defineConfig, devices } from '@playwright/test';

// E2E_TARGET=cloudflare tests the Worker build in the Workers runtime instead of the Node one.
const onCloudflare = process.env.E2E_TARGET === 'cloudflare';
const PORT = Number(process.env.E2E_PORT ?? (onCloudflare ? 3213 : 3211));
// Second server: a plain production build (no preview env), where unpublished projects stay hidden.
const PROD_PORT = Number(process.env.E2E_PROD_PORT ?? 3212);
// Use a preinstalled Chromium when one is provided (CI images, sandboxes); otherwise Playwright's own.
const preinstalled = process.env.PW_CHROMIUM_PATH ?? '/opt/pw-browsers/chromium';
const executablePath = fs.existsSync(preinstalled) ? preinstalled : undefined;

// Each build moves out of .output, so the next one does not replace the files of a running server.
const buildAndStart = (name: string, port: number) =>
  `pnpm build && mkdir -p .e2e && rm -rf .e2e/${name} && mv .output .e2e/${name} && PORT=${port} node .e2e/${name}/server/index.mjs`;

const server = (command: string, port: number) => ({
  command,
  url: `http://localhost:${port}`,
  reuseExistingServer: !process.env.CI,
  timeout: 300_000
});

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
    ...(onCloudflare
      ? []
      : [
          {
            name: 'production',
            testMatch: /\.prod\.spec\.ts$/,
            use: { baseURL: `http://localhost:${PROD_PORT}` }
          }
        ])
  ],
  // SHOW_UNPUBLISHED=1 so unpublished projects are reachable too.
  webServer: onCloudflare
    ? [
        server(
          `SHOW_UNPUBLISHED=1 pnpm build:cloudflare && pnpm start:cloudflare --port ${PORT}`,
          PORT
        )
      ]
    : [
        server(`SHOW_UNPUBLISHED=1 ${buildAndStart('preview', PORT)}`, PORT),
        server(buildAndStart('production', PROD_PORT), PROD_PORT)
      ]
});
