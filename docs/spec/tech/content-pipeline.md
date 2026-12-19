---
type: tech
updated: 2026-12-19
applies:
  - lib/projects.ts
  - lib/project-visibility.ts
  - scripts/check-content.mjs
  - content/**
  - mdx-components.tsx
  - next.config.mjs
---

# Content pipeline

All copy lives in `content/`; projects are MDX with checked front matter.

- `content/home.ts` / `home.de.ts`: home copy and `site` (name, url, links); `content/ui.*.ts`: UI strings.
- `content/projects/<slug>.mdx` plus optional `<slug>.de.mdx`, compiled by `@next/mdx` (`pageExtensions` includes mdx).
- `lib/projects.ts`: `frontmatterSchema` (zod: name, summary ≤70, tagline, three highlights, stack, since, status,
  kind, tags, role, worksWith, lede, tile, site, repo, extra, order, published); `loadProject` parses it,
  strips version numbers from kind and status, and extracts `## ` headings for the table of contents.
- Visibility: `isDev()` is true in `next dev` or with `SHOW_UNPUBLISHED=1`; `toSummary` marks a project
  `linkable` when published or `isDev()`. `lib/project-visibility.ts` holds the client-safe helpers.
- Content gate: `scripts/check-content.mjs` runs before `next build` and fails on `[…]`-style placeholders
  in published project MDX.
- `next.config.mjs` also holds short links: `/linkedin`, `/linkd`, `/github`, and `/cv` (temporary, to LinkedIn).

## Gotchas

- The gate does not scan `content/home*.ts` (lessons: content gate misses home placeholders).
- `distDir` follows `NEXT_DIST_DIR` so the production e2e build does not overwrite `.next`.

Tests: `tests/projects.test.ts`, `tests/check-content.test.ts`, `tests/project-visibility.test.ts`.

In the target: facts move to `packages/catalogue` (zod schema shared by both apps and the profile README);
stories stay as MDX in `apps/intro`; the gate becomes a `vp run` task that also covers home copy.
