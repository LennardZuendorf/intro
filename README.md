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
  Set `published: true` once every `[…]` placeholder is replaced; until then it shows only in `pnpm dev` or a build with `SHOW_UNPUBLISHED=1`.
- Tokens, palettes (`.p-*`) and motion live once in `app/globals.css`.

## Releasing

`main` is staging: every merge builds a Vercel preview, and production does not change.
To release, publish a GitHub Release on a tag (`gh release create v2.1.0 --generate-notes`, or the Releases page). The
`Release` workflow then moves the `production` branch to that tag, and Vercel deploys it.
One-time setting: Vercel project, Settings, Environments, Production, Branch Tracking = `production`.
Roll back by publishing a release on an older tag, or promote an earlier deployment in Vercel.
