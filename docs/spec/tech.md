---
type: hub
updated: 2026-12-18
---

# Tech

Architecture, components and technical constraints. The bullets describe the code as it is today;
the target shape is in [monorepo](concepts/monorepo.md) and arrives through [the plan](plan.md).

## Today

- Next.js 16 (App Router), React 19, Tailwind 4, TypeScript 5.9 (held back by eslint-config-next peers), pnpm.
- Routing: pages live under `app/[lang]`. `proxy.ts` rewrites English URLs to an internal `/en` segment, lets `/de` through,
  and 308-redirects a literal `/en` away. `lib/i18n.ts` (`stripLocale`, `localHref`) maps between public and internal paths.
- Metadata: localized pages use `generateMetadata` per locale (title, description, canonical, hreflang pair).
- Content: `content/home*.ts`, `content/ui.*.ts`, `content/projects/<slug>[.de].mdx` with zod-checked front matter, rendered by `@next/mdx`.
- Content gate: `scripts/check-content.mjs` runs before `next build` and fails on `[…]` placeholders in published project MDX.
  It does not scan `content/home*.ts`.
- Theme via next-themes (class, light default, no system). Palette class on `<html>` set by an inline pre-paint script (`lib/palettes.ts`).
- UI primitives are hand-written in RetroUI/Neobrutalism style (registry unreachable from the sandbox); cmdk + vaul for the command menu.
- Tests: `pnpm test` (vitest, `tests/`), `pnpm test:e2e` (Playwright, `e2e/`, builds in preview mode), `pnpm lint`, `pnpm format:check`, `tsc --noEmit`.
- CI: `.github/workflows/next.js-build.yml` builds on pull requests (Node 20/22/24).

## Target

- [Monorepo](concepts/monorepo.md): `apps/intro`, `apps/ignitr`, `packages/ui`, `packages/catalogue`, two Vercel projects.
- [Next.js on a Vite+ toolchain](decisions/nextjs-on-vite-plus.md): `vp` for tasks, check, test and pre-commit; Next.js builds itself.
- [Monorepo in the profile repo](decisions/monorepo-in-profile-repo.md): the repo moves to `LennardZuendorf/LennardZuendorf`.
