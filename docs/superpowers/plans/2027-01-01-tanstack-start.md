# TanStack Start and Base UI plan

Spec: ../specs/2027-01-01-tanstack-start-design.md
Mode: inline, no subagents.

- [ ] 1. Base UI in packages/ui; remove Radix, vaul, cmdk. Check: types, e2e menu, dialog and tip tests pass.
- [ ] 2. Content through Vite globs, drafts emptied. Check: unit tests; no draft text in a production client build.
- [ ] 3. Routes, head tags, redirects, sitemap, banners on TanStack Start. Check: redirect unit tests, e2e.
- [ ] 4. Remove Next.js and its config, lint rules and CI steps. Check: no `next` import or dependency (next-themes stays).
- [ ] 5. Vercel build (Nitro) and Cloudflare build (wrangler). Check: e2e passes on both builds; `wrangler deploy --dry-run`.
- [ ] 6. Compare screenshots and head tags with the Next.js build. Check: no unexplained difference.
- [ ] 7. README, docs/spec, lessons. Check: `vibe-spec validate --strict`.
- [ ] 8. Pull request with green checks and a working Vercel preview.
