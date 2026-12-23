---
type: hub
updated: 2026-12-23
---

# Tech

Architecture, components and technical constraints. "Today" describes the code as it is;
"Target" is the shape [the plan](plan.md) moves to.

## Today

- Next.js 16 (App Router), React 19, Tailwind 4, TypeScript 5.9 (held back by eslint-config-next peers), pnpm.
  One app at the repo root; `proxy.ts` never reads the host. ignitr.dev and www.ignitr.dev 307-redirect to zuendorf.me (Vercel domain redirect).
- [i18n routing](tech/i18n-routing.md): `proxy.ts`, `lib/i18n.ts` and the locale provider; EN at `/`, DE at `/de`; per-locale metadata.
- [Content pipeline](tech/content-pipeline.md): content files, zod front matter, project visibility (`published`, `SHOW_UNPUBLISHED`), the content gate, short links.
- [Theming](tech/theming.md): tokens, system-default theme, palettes, pre-paint script, fonts, hand-written primitives.
- [CI and release](platform/ci-and-release.md): PR build (lint, format, build; no tests in CI yet), Playwright projects, `main` deploys production today; the release workflow exists but is not active.
- Tests: `pnpm test` (vitest), `pnpm test:e2e` (Playwright), `pnpm lint`, `pnpm format:check`, `tsc --noEmit`.

## Target (concept, not built)

- [Monorepo](concepts/monorepo.md): `apps/intro`, `apps/ignitr`, `packages/ui`, `packages/catalogue`.
- [Vite+ toolchain](concepts/vite-plus-toolchain.md): root `vite.config.ts`, task graph, old → new commands, what M0 verifies.
- [UI package](concepts/ui-package.md): token layers (base, Work, Night, Work-only palettes), Tailwind 4 use from the apps, exports, fonts.
- [Catalogue schema](concepts/catalogue-schema.md): zod schema, rules across entries, getters and the subdomain redirect map.
- [Profile README](concepts/profile-readme.md): root README generated from the catalogue, markers, CI staleness check.
- [Vercel projects](platform/vercel-projects.md): two projects, root directories, ignored build steps, domains and wildcard DNS, env vars.
- [Release per app](platform/release-per-app.md) (proposal): `intro@x.y.z` / `ignitr@x.y.z` tags and a production branch per app.

## Decisions

- [Next.js on a Vite+ toolchain](decisions/nextjs-on-vite-plus.md) · [monorepo in the profile repo](decisions/monorepo-in-profile-repo.md) ·
  [subdomains redirect to paths](decisions/subdomains-redirect-to-paths.md).
