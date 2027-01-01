---
type: hub
updated: 2027-01-01
---

# Plan

Current direction and milestones. Tasks live in the GitHub issues linked per milestone
(tracking issue: ISSUE_EPIC); this file holds only the milestones and the evidence that closes each.

- Done: site redesign (branch `claude/ecstatic-wozniak-u66g1n`, verified 2026-12-10): new tokens and palettes, navbar,
  command menu, hero, home sections, project pages, English/German, legal, OG images, cleanup.
- Done: `apps/intro` and `packages/ui` split out and running on Vite+ (2026-12-31), ahead of M0 to M2.
- Now: zuendorf.me on TanStack Start and Base UI, built for Vercel and Cloudflare Workers.
- Next: add ignitr.dev ([open question](questions/tension-tanstack-start.md)). Publish projects one by one.

## Milestones: two sites, one repo

Each milestone ends with the site live and working; none leaves production half-moved.

| #   | Milestone                   | Done when                                                                                                                                                                                    | Issue    |
| --- | --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| M0  | Spike: Vite+ around Next.js | throwaway branch: `vp install/run/check/test/staged` work on today's site, Vercel builds it, lint-rule gaps listed; superseded by [TanStack Start](decisions/tanstack-start-on-two-hosts.md) | ISSUE_M0 |
| M1  | Workspace                   | today's site lives in `apps/intro` unchanged, Vite+ replaces ESLint/Prettier/husky/lint-staged, CI and Vercel point at the app, all tests green, preview matches production                  | ISSUE_M1 |
| M2  | Move into the profile repo  | repo runs from `LennardZuendorf/LennardZuendorf`, profile README still renders, docs in `docs/`, issues transferred, Vercel deploys from it, `intro` archived                                | ISSUE_M2 |
| M3  | Shared packages             | `packages/ui` (Work + Night tokens, primitives) and `packages/catalogue` used by `apps/intro` with no visual change; profile README generated and checked                                    | ISSUE_M3 |
| M4  | ignitr.dev skeleton         | `apps/ignitr` live on ignitr.dev in Night mode with an index page from the catalogue; subdomain redirects work                                                                               | ISSUE_M4 |
| M5  | Product landing pages       | `/vibe` and `/shards` live                                                                                                                                                                   | ISSUE_M5 |
| M6  | Tool pages                  | `/tools/proxy`, `/tools/mesh`, `/tools/python-bench-action` live; `/tools/remote` as draft                                                                                                   | ISSUE_M6 |
| M7  | Between the sites           | work ↔ night switch in both navbars; stories and product pages link both ways; e2e covers the switch                                                                                         | ISSUE_M7 |
| M8  | zuendorf.me as CV           | `/cv` printable page (EN/DE) replaces the LinkedIn redirect                                                                                                                                  | ISSUE_M8 |

Order: M0 → M1 → M2 → M3, then M4–M6 and M8 in any order, M7 last.
M2 may move before M1 if a single history move is preferred; M1 must not start until M0 passes.

## Consider

- Extend the content gate to `content/home*.ts` (lands in M1 as a `vp run` task).
- Widen the footer column (680px) to match project pages (1080px).
- Close superseded redesign PRs (#20, #21, #22) once #23 merges.
