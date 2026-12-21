---
type: platform
updated: 2026-12-21
---

# Vercel projects

Two Vercel projects, one repo. Layout: [monorepo](../concepts/monorepo.md).

|                   | zuendorf.me                                                 | ignitr.dev                                       |
| ----------------- | ----------------------------------------------------------- | ------------------------------------------------ |
| Project           | existing `intro` project, re-linked in M2                   | new, created in M4                               |
| Root directory    | `apps/intro`                                                | `apps/ignitr`                                    |
| Framework         | Next.js                                                     | Next.js                                          |
| Install / build   | `vp install` / `vp run build --filter intro` (verify in M0) | same with `ignitr`                               |
| Production branch | `production` ([release per app](release-per-app.md))        | `production` or its own branch, see release note |
| Domains           | `zuendorf.me`, `www.zuendorf.me`                            | `ignitr.dev`, `www.ignitr.dev`, `*.ignitr.dev`   |
| Analytics         | Web Analytics + Speed Insights (kept)                       | Web Analytics + Speed Insights                   |

"Include files outside the root directory" stays on so the apps can import `packages/*`.

## Ignored build step

Each project skips a build when nothing it depends on changed:

```bash
# intro
git diff --quiet HEAD^ HEAD -- apps/intro packages/ui packages/catalogue vite.config.ts pnpm-lock.yaml
# ignitr
git diff --quiet HEAD^ HEAD -- apps/ignitr packages/ui packages/catalogue vite.config.ts pnpm-lock.yaml
```

Exit 0 (no diff) skips the build. README-only and `docs/` changes build neither app.

## Domains and DNS

- Today (probed 2026-12-21): ignitr.dev uses Vercel nameservers and has a `*.ignitr.dev` wildcard. ignitr.dev and
  www 307-redirect to zuendorf.me; `ship.ignitr.dev` is the separate Shiplog app; other subdomains return Vercel's 404.
- ignitr.dev and www move off the zuendorf.me redirect onto the ignitr project in M4.
- The ignitr project adds `*.ignitr.dev` as a domain (Vercel DNS is already in place, so the wildcard certificate works).
- A specific domain on another project wins over the wildcard: `ship.ignitr.dev` stays on the Shiplog project and is excluded from
  redirects (`subdomain: false` in the [catalogue](../concepts/catalogue-schema.md)).
- Redirects for subdomains run in `apps/ignitr/proxy.ts` ([decision](../decisions/subdomains-redirect-to-paths.md)).

## Environment variables

| Var                    | Project | Value                                                              |
| ---------------------- | ------- | ------------------------------------------------------------------ |
| `SHOW_UNPUBLISHED`     | intro   | `1` on Preview only, unset on Production                           |
| `SHOW_UNPUBLISHED`     | ignitr  | `1` on Preview only (shows `preview`-status drafts such as remote) |
| `NEXT_PUBLIC_SITE_URL` | both    | canonical origin per project                                       |
