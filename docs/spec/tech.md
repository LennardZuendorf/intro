---
type: hub
updated: 2027-01-01
---

# Tech

Architecture, components and technical constraints. The bullets describe the code as it is today;
the target shape is in [monorepo](concepts/monorepo.md) and arrives through [the plan](plan.md).

## Today

- pnpm workspace: `apps/intro` is zuendorf.me, `packages/ui` (`@zuendorf/ui`) is the look and the parts a second site can use.
  Paths below are relative to `apps/intro`.
- `@zuendorf/ui` ships TypeScript source and never imports a router or framework: a component that needs a link, a path or a text gets it as a prop.
  `tokens.css` is plain CSS, so a site without React or Tailwind can still use the colours. `palettes.css` is a separate import.
- TanStack Start and Router, React 19, Base UI, Tailwind 4, TypeScript 5.9, pnpm.
- Toolchain: Vite+ (`vp`) for install, format, lint, type check, unit tests and git hooks (`.vite-hooks/`), configured in the
  root `vite.config.ts`. `apps/intro/vite.config.ts` builds the site (`vp build`).
- Routing: file routes in `app/routes`. The optional segment `{-$locale}` is empty for English and `de` for German; any other value is a 404.
  `app/server.ts` answers redirects first (`lib/redirects.ts`: short links, a literal `/en`, trailing slashes).
- Hosting: one source, two builds ([decision](decisions/tanstack-start-on-two-hosts.md)). Pages are prerendered; 404s, redirects, the sitemap,
  the README banners and server functions run on the server. A Worker has no file system and its clock reads 1970 while modules load.
- Metadata: localized pages use the route's `head` per locale (title, description); `languageLinks` adds canonical and hreflang.
- Content: `content/home*.ts`, `content/ui.*.ts`, `content/projects/<slug>[.de].mdx` with zod-checked front matter, read through `import.meta.glob`
  in `lib/projects.server.ts`. `plugins/hide-drafts.ts` empties unpublished articles in the browser build.
- Content gate: `scripts/check-content.mjs` runs before `vp build` and fails on `[…]` placeholders in published project MDX.
  It does not scan `content/home*.ts`.
- Profile README banner: `/readme.svg` and `/readme-dark.svg` (`lib/readme-banner.ts`) draw the hero from `content/home.ts` with embedded fonts;
  the GitHub profile README loads them, so renaming these routes breaks it.
- Theme via next-themes (class, follows the system by default). Palette class on `<html>` set by an inline pre-paint script (`packages/ui/src/lib/palettes.ts`).
- UI primitives (`packages/ui/src/components`) are Base UI parts in RetroUI/Neobrutalism style; the command menu is its Autocomplete in a Dialog, or in a Drawer on phones.
- Tests: `pnpm test` (`vp test`, `tests/` in each workspace folder), `pnpm test:e2e` (Playwright, `e2e/`, builds with SHOW_UNPUBLISHED=1; set it on Vercel previews to see unpublished projects; `E2E_TARGET=cloudflare` tests the Worker), `pnpm lint` (`vp check`: format, lint, types).
