---
type: decision
updated: 2026-12-23
---

# Subdomains redirect to paths

**Decision:** project pages live at paths on ignitr.dev. Subdomains are short links that redirect
there (308 for a published project; 307 for an unknown subdomain or a draft, so a name can still be claimed): `vibe.ignitr.dev` → `/vibe`, `shards.ignitr.dev` → `/shards`,
`mesh.ignitr.dev` → `/tools/mesh`, `proxy.ignitr.dev` → `/tools/proxy`; an unknown subdomain → `/`.
The redirect map comes from the project catalogue.
**Why:** one app and one sitemap, no per-project deploy; subdomains still work on a slide or a README badge.
Flow: [subdomain redirect](../flows/subdomain-redirect.md).
**Instead of:** one app per subdomain; host rewrites that serve the same page on two URLs.
**Exception:** a subdomain that runs its own app (e.g. `ship.ignitr.dev`, Shiplog) stays assigned to that app's
Vercel project, which wins over the wildcard.
