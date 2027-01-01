---
type: concept
updated: 2027-01-01
---

# Monorepo (target)

The target layout. `apps/intro` and `packages/ui` exist (see the [tech hub](../tech.md)); the rest does not yet.
[The plan](../plan.md) moves it here step by step. The framework of ignitr.dev is
[open](../questions/tension-tanstack-start.md).

```
README.md              GitHub profile README (generated, see catalogue)
apps/intro/            zuendorf.me, TanStack Start, EN/DE, Work mode
apps/ignitr/           ignitr.dev, framework open, English, Night mode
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
- `vp dev` and `vp build` run zuendorf.me. Decision: [TanStack Start on two hosts](../decisions/tanstack-start-on-two-hosts.md).
- Playwright e2e per app.

## Deploy

- Two Vercel projects from one repo: root directory `apps/intro` and `apps/ignitr`.
- Each project skips a build when nothing in its app or the packages it uses changed.
- ignitr.dev also serves `*.ignitr.dev`; explicit DNS records (e.g. `ship.ignitr.dev`) win over the wildcard.
