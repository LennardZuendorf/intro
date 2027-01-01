# zuendorf.me on TanStack Start and Base UI

## Context

Serves: Lennard, 2027-01-01: "migrating fully to BaseUI and Tanstack Start with parallel Vercel & CF Workers Deployments".
Constrained-by: same URLs, look and content; packages/ui imports no framework or router; drafts never ship in a production build.

## Design

- **Framework.** TanStack Start (Vite, built by Vite+) replaces Next.js. Source stays in `app/`, routes in `app/routes`.
- **Languages.** One optional route segment, `{-$locale}`: English at `/`, German at `/de`. The internal `/en` rewrite goes away;
  a literal `/en` still redirects (308).
- **Redirects.** One pure function, `lib/redirects.ts`, called by the server entry, so both hosts answer the same.
- **Content.** MDX through `@mdx-js/rollup`, listed with `import.meta.glob`, because a Worker has no file system. Server functions
  return plain data. Article bodies sit in the project page's chunk; the build empties unpublished ones.
- **Pages** are prerendered at build. Unknown URLs, redirects, SVG banners and the sitemap run on the server.
- **Base UI** replaces Radix (button, tabs, dialog), vaul (Drawer) and cmdk (Autocomplete inside a Dialog). The role tip becomes a Popover.
- **Hosting.** The same source builds twice. Default: Nitro, which Vercel deploys. `DEPLOY_TARGET=cloudflare`: the Cloudflare Vite
  plugin with `wrangler.jsonc`. Each host builds from Git on its own; the domain stays on Vercel. Vercel Analytics and Speed
  Insights load only on Vercel.
- **Images and fonts.** The share image becomes a static PNG. Fonts come from Fontsource, with the fallback metrics Next.js used.

## Out of scope

Moving the domain to Cloudflare, ignitr.dev, analytics for Cloudflare.
