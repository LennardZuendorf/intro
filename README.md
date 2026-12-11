# zuendorf.me

Personal site: Next.js 16, React 19, Tailwind v4, Neobrutalism-styled primitives. Design source of truth is the
"zuendorf.me — Design brief (E)" doc; the implementation plan is in `docs/superpowers/`.

```bash
pnpm install
pnpm dev          # preview unpublished project pages here
pnpm build        # fails if a published project still has a [placeholder]
```

## Content

- Home copy: `content/home.ts`
- Projects: `content/projects/<slug>.mdx` (zod-validated front-matter, see `lib/projects.ts`).
  Set `published: true` once every `[…]` placeholder is replaced; until then the page is dev-only.
- Tokens, palettes (`.p-*`) and motion live once in `app/globals.css`.
