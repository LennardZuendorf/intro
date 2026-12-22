---
type: concept
updated: 2026-12-22
---

# ignitr.dev tool page

A small page per infra tool at `/tools/<slug>`: enough to know what it is and to start using it.
Look: [Night mode](night-mode.md). Facts from the [catalogue](project-catalogue.md).

## Anatomy

1. **Header.** Name, one line, status badge, repo link.
2. **Use it.** One install or usage snippet with a copy button (a CLI line, a Docker line, or a
   workflow `uses:` block for an action).
3. **What it does.** Up to five short bullets.
4. **Part of.** The parent product, if any, with a link; the parent's page lists this tool back.
5. **Links.** Repo, releases, licence.

Short page: no demo section, no story section, no sub-pages.

## Tools

| Tool                | Snippet kind                 | Parent | Status at launch                                                   |
| ------------------- | ---------------------------- | ------ | ------------------------------------------------------------------ |
| proxy (rproxy)      | run or install line          | none   | preview                                                            |
| mesh                | install line                 | none   | preview                                                            |
| pytest-bench-action | GitHub Actions `uses:` block | none   | live                                                               |
| remote              | none yet                     | none   | draft (not listed, see [lifecycle](../flows/project-lifecycle.md)) |

Parents and statuses: [ignitr.dev catalogue scope](../decisions/ignitr-catalogue-scope.md). remote stays hidden until it has a README and a release.

## Rules

- The snippet is copied from the tool's own README and must work as shown.
- A tool page never repeats its parent's pitch; it links to it.
- Subdomain short links resolve here ([subdomain redirect](../flows/subdomain-redirect.md)).
