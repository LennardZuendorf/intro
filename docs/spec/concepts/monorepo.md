---
type: concept
updated: 2026-12-21
---

# Monorepo (target)

The target layout. Today the repo is a single Next.js app at the root (see the tech hub);
[the plan](../plan.md) moves it here step by step.

```
README.md              GitHub profile README (generated, see catalogue)
apps/intro/            zuendorf.me, Next.js, EN/DE, Work mode
apps/ignitr/           ignitr.dev, Next.js, English, Night mode
packages/ui/           tokens (both modes, palettes), primitives, navbar shell, work/night switch
packages/catalogue/    project catalogue: zod schema + data, used by both apps and the README script
docs/                  development guide, spec root (docs/spec), superpowers specs and plans
vite.config.ts         Vite+ config: lint, fmt, test, staged, tasks
pnpm-workspace.yaml
```

## Toolchain

- Vite+ (`vp`) runs the workspace: `vp install`, `vp run <task>` (cached, dependency-aware),
  `vp check` (Oxfmt, Oxlint, type check), `vp test` (Vitest), `vp staged` (pre-commit).
  It replaces ESLint, Prettier, husky and lint-staged.
- Next.js keeps its own dev server and build (`next dev`, `next build`, Turbopack), run as package
  scripts through `vp run`. Decision: [Next.js on Vite+](../decisions/nextjs-on-vite-plus.md).
- Playwright e2e per app.

## Deploy

- Two Vercel projects from one repo: root directory `apps/intro` and `apps/ignitr`.
- Each project skips a build when nothing in its app or the packages it uses changed.
- ignitr.dev also serves `*.ignitr.dev`; a subdomain assigned to another Vercel project (e.g. `ship.ignitr.dev`, Shiplog) wins over the wildcard.
