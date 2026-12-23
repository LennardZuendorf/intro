---
type: platform
updated: 2026-12-23
---

# CI and release

How a change gets checked and shipped today.

## Checks

- `.github/workflows/next.js-build.yml` on every pull request (and manual): Node 20, 22 and 24;
  `pnpm install --frozen-lockfile`, `pnpm run lint`, `pnpm run format:check`, `pnpm run build`
  (which runs the content gate first). Unit and e2e tests are not run in CI yet.
- Local gates: husky + lint-staged (ESLint, Prettier) on commit, lint and build on push; `pnpm test` (vitest, `tests/`);
  `pnpm test:e2e` (Playwright).

## E2E

- `playwright.config.ts` starts two servers: a preview build with `SHOW_UNPUBLISHED=1` (port 3211)
  and a plain production build into `.next-prod` via `NEXT_DIST_DIR` (port 3212).
- Project `preview` runs every spec except `*.prod.spec.ts`; project `production` runs `*.prod.spec.ts`
  (today `e2e/no-projects.prod.spec.ts`: no project surface, routes 404, sitemap clean).
- Uses the preinstalled Chromium when present; traces off.
- The preview build overwrites `.next`: rebuild before a local production check (lessons: e2e preview build overwrites .next).

## Release

- Today every merge to `main` deploys zuendorf.me to production: there is no `production` branch and the
  release workflow has never run (checked 2026-12-23).
- Intended, not active yet: `main` is staging once Vercel's production branch is set to `production`.
- Then publishing a GitHub Release runs `.github/workflows/release.yml`: it checks the tagged commit is on `main`,
  then force-pushes it to the `production` branch, which Vercel deploys to production (zuendorf.me).
- Manual re-run via `workflow_dispatch` with a tag.
- Set `SHOW_UNPUBLISHED=1` on Vercel previews to review unpublished projects; without it previews match production.
- Vercel analytics and speed insights are on (`app/[lang]/layout.tsx`).

In the target: one workflow running `vp check`, `vp test`, `vp run build` and e2e per app; two Vercel projects
(`apps/intro`, `apps/ignitr`). Release tags that name the app are a proposal for M1: [release per app](release-per-app.md).
