---
type: hub
updated: 2026-12-31
---

# Tech

Architecture, components and technical constraints. The bullets describe the code as it is today;
the target shape is in [monorepo](concepts/monorepo.md) and arrives through [the plan](plan.md).

## Today

- pnpm workspace: `apps/intro` is zuendorf.me, `packages/ui` (`@zuendorf/ui`) is the look and the parts a second site can use.
  Paths below are relative to `apps/intro`.
- `@zuendorf/ui` ships TypeScript source and never imports Next.js: a component that needs a link, a path or a text gets it as a prop.
  `tokens.css` is plain CSS, so a site without React or Tailwind can still use the colours. `palettes.css` is a separate import.
- Next.js 16 (App Router), React 19, Tailwind 4, TypeScript 5.9, pnpm.
- Toolchain: Vite+ (`vp`) for install, format, lint, type check, unit tests and git hooks (`.vite-hooks/`), configured in the
  root `vite.config.ts`. `next build` still builds the site.
- Routing: pages live under `app/[lang]`. `proxy.ts` rewrites English URLs to an internal `/en` segment, lets `/de` through,
  and 308-redirects a literal `/en` away. `lib/i18n.ts` (`stripLocale`, `localHref`) maps between public and internal paths.
- Metadata: localized pages use `generateMetadata` per locale (title, description, canonical, hreflang pair).
- Content: `content/home*.ts`, `content/ui.*.ts`, `content/projects/<slug>[.de].mdx` with zod-checked front matter, rendered by `@next/mdx`.
- Content gate: `scripts/check-content.mjs` runs before `next build` and fails on `[…]` placeholders in published project MDX.
  It does not scan `content/home*.ts`.
- Profile README banner: `/readme.svg` and `/readme-dark.svg` (`lib/readme-banner.ts`) draw the hero from `content/home.ts` with embedded fonts;
  the GitHub profile README loads them, so renaming these routes breaks it.
- Theme via next-themes (class, follows the system by default). Palette class on `<html>` set by an inline pre-paint script (`packages/ui/src/lib/palettes.ts`).
- UI primitives (`packages/ui/src/components`) are hand-written in RetroUI/Neobrutalism style (registry unreachable from the sandbox); cmdk + vaul for the command menu.
- Tests: `pnpm test` (`vp test`, `tests/` in each workspace folder), `pnpm test:e2e` (Playwright, `e2e/`, builds with SHOW_UNPUBLISHED=1; set it on Vercel previews to see unpublished projects), `pnpm lint` (`vp check`: format, lint, types).
