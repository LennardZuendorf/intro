---
type: area
updated: 2026-12-19
code:
  - app/[lang]/projects/[slug]/page.tsx
  - components/article-tabs.tsx
  - components/code-block.tsx
  - components/toc.tsx
  - components/tag.tsx
  - components/project-tile.tsx
  - mdx-components.tsx
  - content/projects
---

# Project pages

One shared template renders every project article at `/projects/<slug>` and `/de/projects/<slug>`.

- `generateStaticParams` pre-renders published projects only, for both locales;
  `dynamicParams = true` on this segment lets unpublished ones render on demand where allowed.
- `find(slug, lang)` returns the project when it is published or `isDev()` is true
  (local dev, or a build with `SHOW_UNPUBLISHED=1`); otherwise the page 404s.
- Layout: header 780px, full-width banner (`ProjectBanner`), article 680px with a sticky aside
  (facts: status, role, stack, works with, since; links to site and repo; `Toc` "On this page").
- Prev/next navigation cycles through the visible projects in `order`.
- `generateMetadata` sets title, tagline as description, canonical per locale and the en/de pair.
- MDX elements map through `mdx-components.tsx` (code blocks with copy button, tabs).

## Content today

indexed, vibe-kit, shards, shiplog, each in English and German; all `published: false`.

## Gotchas

- `dynamicParams` belongs on this segment, never the `[lang]` layout (lessons: layout dynamicParams).
- A German article missing falls back to the English MDX (`articleFile`).

In the target: the story stays in `apps/intro`; facts (status, stack, repo) come from
`packages/catalogue`, and the product page lives on ignitr.dev.
