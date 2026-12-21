---
type: flow
updated: 2026-12-21
---

# Subdomain redirect

How a request to `*.ignitr.dev` reaches a page. Decision:
[subdomains redirect to paths](../decisions/subdomains-redirect-to-paths.md).

## Flow

1. Vercel routing: a host assigned to another project (e.g. `ship.ignitr.dev`) goes there; every other subdomain
   matches the `*.ignitr.dev` domain on the ignitr project and reaches the app.
2. The app reads the host. `ignitr.dev` and `www.ignitr.dev` serve pages
   (`www` redirects to the bare domain).
3. Any other subdomain is looked up in the redirect map, which is built from the
   [project catalogue](../concepts/project-catalogue.md):

| Host                             | Goes to                                      |
| -------------------------------- | -------------------------------------------- |
| `vibe.ignitr.dev`                | `/vibe`                                      |
| `shards.ignitr.dev`              | `/shards`                                    |
| `proxy.ignitr.dev`               | `/tools/proxy`                               |
| `mesh.ignitr.dev`                | `/tools/mesh`                                |
| `python-bench-action.ignitr.dev` | `/tools/python-bench-action`                 |
| `remote.ignitr.dev`              | `/tools/remote` once live, `/` while a draft |

4. A path on the subdomain is dropped (`mesh.ignitr.dev/anything` → `/tools/mesh`); query strings stay.

## Status codes

- Known subdomain → **308** permanent redirect (also catches `www`).
- Unknown subdomain → **307** temporary redirect to `/`, so a future project can claim the name.
- Draft project → **307** to `/` until it goes live, then 308.

## Exceptions

- A subdomain that runs its own app is assigned to that app's Vercel project and never reaches this flow.
  Known today: `ship.ignitr.dev` (Shiplog, a separate static app, live).
- Preview deployments on Vercel URLs skip the redirect map.
