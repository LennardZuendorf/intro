---
type: concept
updated: 2026-12-23
---

# Vite+ toolchain

How `vp` runs the workspace around the Next.js apps. Decision: [Next.js on Vite+](../decisions/nextjs-on-vite-plus.md).
Layout: [monorepo](monorepo.md).

## Root `vite.config.ts`

```ts
import { defineConfig } from 'vite-plus';
export default defineConfig({
  test: { projects: ['packages/*', 'apps/*'] }, // Vitest; verify in M0
  lint: { ignorePatterns: ['**/.next/**', '**/.next-prod/**'] }, // Oxlint + react/next plugins
  fmt: { singleQuote: true, jsxSingleQuote: true, printWidth: 100, trailingComma: 'none' }, // match today's Prettier
  staged: { '*': 'vp check --fix' },
  run: { tasks: { readme: README, 'readme:check': README_CHECK, 'content:check': CONTENT_GATE } }
});
```

Per-app `package.json` keeps `dev`, `build` (`next build`), `start`, `test:e2e`; `vp run build` runs them in
dependency order with caching. Packages ship TS source and have no build step. `readme` runs
`scripts/profile-readme.mjs` (cache inputs: catalogue source, `apps/intro/content/home.ts`, `scripts/readme/**`); `content:check` runs the intro gate.

## Task graph

```
catalogue (test)  ─┬─> ui (test) ─┬─> intro: content:check → build → e2e
                   │              └─> ignitr: build → e2e
                   └─> readme / readme:check
```

## Commands

| Today                                            | Target                                                                |
| ------------------------------------------------ | --------------------------------------------------------------------- |
| `pnpm install`                                   | `vp install`                                                          |
| `pnpm dev`                                       | `vp run dev --filter intro` (or `ignitr`); verify filter syntax in M0 |
| `pnpm build` (gate + next build)                 | `vp run build` (content:check runs first for intro)                   |
| `pnpm lint`, `pnpm format:check`, `tsc --noEmit` | `vp check`                                                            |
| `pnpm lint:fix`, `pnpm format`                   | `vp check --fix`                                                      |
| `pnpm test`                                      | `vp test`                                                             |
| `pnpm test:e2e`                                  | `vp run test:e2e` (Playwright stays)                                  |
| husky + lint-staged                              | `vp staged` hook (installed by `vp migrate`)                          |
| CI `pnpm/action-setup` + `setup-node`            | `voidzero-dev/setup-vp` pinned to an exact version                    |

## M0 must verify

- `vp migrate` on today's repo; what it rewrites (lint-staged, husky, Prettier config).
- Oxlint coverage of `eslint-config-next` rules (`next/no-img-element`, `react-hooks/*`, core-web-vitals); list gaps.
- `vp check` type check on the Next.js tsconfig (`next-env.d.ts`, `.next/types` plugin).
- Task `dependsOn` / filter syntax, cache hits on a second `vp run build`, and Vercel building via `vp`.
- Oxfmt output vs Prettier on MDX and CSS (Oxfmt may not format MDX: keep Prettier for `*.mdx` if so).
