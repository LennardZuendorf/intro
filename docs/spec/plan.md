---
type: hub
updated: 2026-12-21
---

# Plan

Current direction and milestones. Each milestone is a GitHub milestone with one parent issue and its sub-issues
(tracking issue: [#33](https://github.com/LennardZuendorf/intro/issues/33)); this file holds only the milestones and the evidence that closes each.

- Done: site redesign (branch `claude/ecstatic-wozniak-u66g1n`, verified 2026-12-10): new tokens and palettes, navbar,
  command menu, hero, home sections, project pages, English/German, legal, OG images, cleanup.
- Now: merge the redesign PR (launch without projects, 2026-12-15 changes); then publish the indexed, Shards and
  Vibe Kit stories, and write and publish the Shiplog story (launch content, not a milestone; #41).

## Milestones: two sites, one repo

Each milestone ends with the site live and working; none leaves production half-moved.

| #   | Milestone                   | Done when                                                                                                                                                                             | Issue                                                     |
| --- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| M0  | Spike: Vite+ around Next.js | throwaway branch: `vp install/run/check/test/staged` work on today's site, Vercel builds it, lint-rule gaps listed; [decision](decisions/nextjs-on-vite-plus.md) confirmed or amended | [#24](https://github.com/LennardZuendorf/intro/issues/24) |
| M1  | Workspace                   | today's site lives in `apps/intro` unchanged, Vite+ replaces ESLint/Prettier/husky/lint-staged, CI and Vercel point at the app, all tests green, preview matches production           | [#25](https://github.com/LennardZuendorf/intro/issues/25) |
| M2  | Move into the profile repo  | repo runs from `LennardZuendorf/LennardZuendorf`, profile README still renders, docs in `docs/`, issues transferred, Vercel deploys from it, `intro` archived                         | [#26](https://github.com/LennardZuendorf/intro/issues/26) |
| M3  | Shared packages             | `packages/ui` (Work + Night tokens, primitives) and `packages/catalogue` used by `apps/intro` with no visual change; profile README generated and checked                             | [#27](https://github.com/LennardZuendorf/intro/issues/27) |
| M4  | ignitr.dev skeleton         | `apps/ignitr` live on ignitr.dev in Night mode with an index page from the catalogue; subdomain redirects work                                                                        | [#28](https://github.com/LennardZuendorf/intro/issues/28) |
| M5  | Product landing pages       | `/vibe`, `/shards`, `/indexed`, `/shiplog` live                                                                                                                                       | [#29](https://github.com/LennardZuendorf/intro/issues/29) |
| M6  | Tool pages                  | `/tools/proxy`, `/tools/mesh`, `/tools/pytest-bench-action` live; `/tools/remote` as draft                                                                                            | [#30](https://github.com/LennardZuendorf/intro/issues/30) |
| M7  | Between the sites           | work ↔ night switch in both navbars; stories and product pages link both ways; e2e covers the switch                                                                                  | [#31](https://github.com/LennardZuendorf/intro/issues/31) |
| M8  | zuendorf.me as CV           | `/cv` printable page (EN/DE) replaces the LinkedIn redirect                                                                                                                           | [#32](https://github.com/LennardZuendorf/intro/issues/32) |

Tracking on GitHub: each row is a [GitHub milestone](https://github.com/LennardZuendorf/intro/milestones) holding the parent issue and its
`Mn.k` sub-issues (one PR each). Owner decisions are `decision`-labelled issues (#34–#43) under the tracking issue; an
implementation issue that waits on one says so. A decided issue updates its spec note, then closes.

Order: M0 → M1 → M2 → M3, then M4–M6 and M8 in any order, M7 last.
M2 may move before M1 if a single history move is preferred; M1 must not start until M0 passes.

## Runbooks and proposals

- [Repo move](concepts/repo-move.md): M2 step by step, with rollback.
- [Release per app](platform/release-per-app.md) (proposal): decide in M1.

## Consider

- Extend the content gate to `content/home*.ts` (lands in M1 as a `vp run` task).
- Run vitest and Playwright in CI (today CI only lints and builds; lands in M1).
- Widen the footer column (680px) to match project pages (1080px).
- Close superseded redesign PRs (#20, #21, #22) once #23 merges.
