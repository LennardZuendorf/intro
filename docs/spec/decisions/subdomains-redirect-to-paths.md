---
type: decision
updated: 2026-12-18
---

# Subdomains redirect to paths

**Decision:** project pages live at paths on ignitr.dev. Subdomains are short links that redirect
there with a permanent redirect: `vibe.ignitr.dev` → `/vibe`, `shards.ignitr.dev` → `/shards`,
`mesh.ignitr.dev` → `/tools/mesh`, `proxy.ignitr.dev` → `/tools/proxy`; an unknown subdomain → `/`.
The redirect map comes from the project catalogue.
**Why:** one app and one sitemap, no per-project deploy; subdomains still work on a slide or a README badge.
**Instead of:** one app per subdomain; host rewrites that serve the same page on two URLs.
**Exception:** a subdomain that runs its own app (e.g. `ship.ignitr.dev`) keeps an explicit DNS record,
which wins over the wildcard.
