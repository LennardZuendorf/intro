---
type: decision
updated: 2026-12-22
---

# ignitr.dev catalogue scope

**Decision:** ignitr.dev lists four products and four tools.

| Entry               | Kind    | Page                         | Status at launch | Parent | Links to                            |
| ------------------- | ------- | ---------------------------- | ---------------- | ------ | ----------------------------------- |
| Vibe Kit (`vibe`)   | product | `/vibe`                      | preview          | —      | repo                                |
| Shards (`shards`)   | product | `/shards`                    | preview          | —      | repo                                |
| indexed (`indexed`) | product | `/indexed`                   | live (beta)      | —      | indexed.sh, repo, PyPI              |
| Shiplog (`shiplog`) | product | `/shiplog`                   | live             | —      | ship.ignitr.dev (no repo)           |
| rproxy (`proxy`)    | tool    | `/tools/proxy`               | preview          | none   | repo                                |
| mesh (`mesh`)       | tool    | `/tools/mesh`                | preview          | none   | repo                                |
| pytest-bench-action | tool    | `/tools/pytest-bench-action` | live             | none   | repo, Marketplace `@v1`             |
| remote (`remote`)   | tool    | `/tools/remote`              | draft (hidden)   | none   | — until it has a README and release |

**Why:** each entry is a developer-facing project with a repo or a live site. indexed has its own
site and the most traction, and shards uses it; Shiplog already runs at `ship.ignitr.dev`. No tool
names a parent product, so all stand alone. Statuses follow releases and READMEs
(checked 2026-12-21).
**Instead of:** keeping indexed and Shiplog as personal-site stories only; grouping proxy under vibe.
**Names:** today's `mesh` (first called meshed) is a new project. It is not the older mesh that Shards
grew out of, so the two are unrelated; the `proxy` repo ships the `rproxy` binary and brand; `vibe` is branded Vibe Kit; the GitHub
Action is `pytest-bench-action` (the repo name). Decided in #34, #38, #39, #42.
**Detail:** [project catalogue](../concepts/project-catalogue.md), [tool page](../concepts/ignitr-tool-page.md).
