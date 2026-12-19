---
type: concept
updated: 2026-12-19
---

# Profile README

The repo's root `README.md` is the GitHub profile at github.com/LennardZuendorf
([decision](../decisions/monorepo-in-profile-repo.md)). Part of it is generated so it never disagrees with the sites.

## Inputs

- `packages/catalogue`: entries with `readme` in `sites` ([schema](catalogue-schema.md)).
- `apps/intro/content/home.ts`: title, location, current role (`now`), short about line. English only.
- `scripts/readme/template.md`: the hand-written frame.

## Template and markers

```md
# Hi, I'm Lennard <- hand-written

<!-- generated:intro -->     role, location, links to zuendorf.me and ignitr.dev
<!-- /generated:intro -->
<!-- generated:projects -->  table: name · tagline · status · link (ignitr page, else repo)
<!-- /generated:projects -->

## Stack, quick facts <- hand-written, edited in template.md

<!-- generated:footer -->    "this repo builds zuendorf.me and ignitr.dev" + docs/ link
<!-- /generated:footer -->
```

Only text between `generated:*` markers is written by the script. Everything else comes from `template.md`
verbatim; editing `README.md` directly is undone on the next run (a comment at the top says so).
Badges and images stay in the hand-written parts; `img/` stays at the repo root.

## Generator

`scripts/profile-readme.mjs` (run via `vp run readme`): reads the inputs, renders the marker blocks,
writes `README.md`. `--check` renders to memory and exits 1 with a diff when the committed file differs.

## CI

- `readme:check` runs in the PR workflow; a stale README fails the check with "run vp run readme".
- No bot commits: the author regenerates locally (`vp staged` can run it when catalogue or home content changes).

## Not in scope

German content, stats widgets, scheduled jobs. The README changes only when the catalogue or home content changes.
