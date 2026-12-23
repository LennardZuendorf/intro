---
type: concept
updated: 2026-12-23
---

# Two sites

One person, two audiences, two domains. Both are built from one repo and one design system.
Decision: [two sites, one system](../decisions/two-sites-one-system.md).

## zuendorf.me: work

- Reader: recruiters, hiring managers, peers. Question it answers: "who is this and can they do the job?"
- Personal website and CV. Changes rarely (a few times a year).
- English at `/`, German at `/de`; every page in both.
- Pages: `/` (about, beliefs, now, work, projects, contact), `/projects/<slug>` (the story of a project),
  `/cv` (printable CV, replaces today's LinkedIn redirect), `/legal`.
- Look: the Work mode (paper). Visitors keep the palette picker; light/dark follows the system setting.

## ignitr.dev: night

- Reader: developers who might use the tools. Question it answers: "what is it, does it fit, how do I start?"
- Indie dev label for products and infra tools. Changes often (every release).
- English only.
- Pages: `/` (index of everything: products, then tools), one-page landing pages for products
  (`/vibe`, `/shards`, `/indexed`, `/shiplog`), small pages for tools (`/tools/proxy`, `/tools/mesh`,
  `/tools/pytest-bench-action`, later `/tools/remote`). Scope: [catalogue scope](../decisions/ignitr-catalogue-scope.md).
- Product subdomains redirect to their page: [subdomains redirect](../decisions/subdomains-redirect-to-paths.md).
- Look: the Night mode (terminal-dark), no palette picker, no light theme.

## Between them

- A work ↔ night switch in both navbars links to the other site (see [work and night](work-and-night.md)).
- Projects: [story here, product there](../decisions/story-here-product-there.md).
- What appears where comes from one [project catalogue](project-catalogue.md).
