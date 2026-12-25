---
type: concept
updated: 2026-12-25
---

# Project catalogue

One list of every project, shared by zuendorf.me, ignitr.dev and the GitHub profile README,
so the three never disagree.

## Entry

Each entry holds facts only, no prose:
name, slug, tagline, status (idea, preview, live, archived), repo, install line, stack,
kind, parent, and the sites it appears on.

## Kinds

| Kind    | On ignitr.dev                                              | Examples                                 |
| ------- | ---------------------------------------------------------- | ---------------------------------------- |
| product | one-page landing page at `/<slug>`                         | vibe, shards                             |
| tool    | small page at `/tools/<slug>`, links to its parent product | proxy, mesh, python-bench-action, remote |

A tool may name a parent product (mesh → shards). The tool page links to the parent; the parent
page lists its tools under "works with".

## Stories

zuendorf.me keeps a short story per project (why it exists, what was learned) as MDX next to the
site, not in the catalogue. A story links to the ignitr.dev page; the ignitr.dev page links back.
Decision: [story here, product there](../decisions/story-here-product-there.md).

## Profile README

Today it is written by hand; only its banner follows the site (`/readme.svg`). Target:
The GitHub profile README is generated from the catalogue and the site's about text.
A check fails when the committed README is out of date.
Decision: [monorepo in the profile repo](../decisions/monorepo-in-profile-repo.md).

## Open

- Which of today's zuendorf.me projects (indexed, Shiplog) also get an ignitr.dev page.
- The parent of proxy and python-bench-action, if any.
