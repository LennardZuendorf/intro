---
type: question
updated: 2027-01-01
---

# TanStack Start replaces Next.js

Lennard's direction on 2026-12-31 differs from three notes in this spec. They stay as written until the next strategy pass.

| Direction on 2026-12-31                                                          | What the spec says                                                           |
| -------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| zuendorf.me moves from Next.js to TanStack Start                                 | [Next.js on Vite+](../decisions/nextjs-on-vite-plus.md)                      |
| ignitr.dev is a dark-only variant of zuendorf.me with the same neobrutalist look | [Work and night](../concepts/work-and-night.md): own shape, type and density |
| ignitr.dev is built with TanStack Start or VitePress                             | [Two sites](../concepts/two-sites.md) and the plan: Next.js                  |

## Open

- Which framework does ignitr.dev use? VitePress runs on Vue, so it could take the styles from `@zuendorf/ui` but none of
  the React components.
- Does each project get its own website?
- Lennard wants to be able to deploy to Cloudflare Workers too (2027-01-01). Suggested with the TanStack Start move, next to Vercel.
- Vite+ is in place (2026-12-31). After the move it should also build the site instead of `next build`.
