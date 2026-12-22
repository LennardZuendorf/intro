---
type: concept
updated: 2026-12-22
---

# ignitr.dev product landing page

One page per product (`/vibe`, `/shards`, `/indexed`, `/shiplog`) that answers: what is it, does it fit me, how do I start.
Look: [Night mode](night-mode.md). Data split: facts from the [catalogue](project-catalogue.md),
prose from the page's own MDX.

## Sections

| #   | Section      | Must contain                                                                                    | Source                             |
| --- | ------------ | ----------------------------------------------------------------------------------------------- | ---------------------------------- |
| 1   | Hero         | name, one-line pitch, status badge, install line with copy button, repo link                    | catalogue                          |
| 2   | Demo         | one screenshot, short screen recording or terminal transcript; alt text that says what it shows | page                               |
| 3   | What it does | 3–5 features, each a short heading and one or two sentences                                     | page                               |
| 4   | How it works | a short explanation or diagram of the moving parts                                              | page                               |
| 5   | Get started  | the steps from install to first useful result, copyable                                         | page (install line from catalogue) |
| 6   | Works with   | tools whose parent is this product; hidden while there are none (true at launch)                | catalogue                          |
| 7   | Links        | docs, repo, changelog or releases, licence                                                      | catalogue                          |
| 8   | The story    | one line and a link to the zuendorf.me story, only when it is published                         | catalogue                          |

## Rules

- One page, no sub-navigation. Long documentation lives in the product's own docs, linked.
- Every claim on the page is true for the current release; no roadmap features in "what it does".
- Preview products say so in the hero, next to the install line.
- Sections 6 and 8 hide when empty; no other section may be empty.
- Page title and description per product; OG image built from the hero facts.

## Products

- **vibe** (Vibe Kit): agent workflow harness (spec, flow, review). **shards**: tasks for humans and agents in Markdown you own (CLI, MCP server, macOS app).
- **indexed**: local hybrid semantic index (MCP, CLI, LSP); primary link is indexed.sh, install via PyPI `indexed-sh`.
- **shiplog**: public roadmaps from GitHub Issues; code is not public, so the hero links to ship.ignitr.dev instead of a repo.
  Copy: Claude drafts it from the repo README and this note; the owner reviews and edits before launch (decided in #43).
