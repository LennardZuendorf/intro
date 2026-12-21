---
type: concept
updated: 2026-12-21
---

# ignitr.dev index

The home page of ignitr.dev: everything at a glance, for a developer deciding what to look at.
Look: [Night mode](night-mode.md). Data: [project catalogue](project-catalogue.md).

## Sections, top to bottom

1. **Header.** `ignitr` in mono with the amber cursor ([identity](../decisions/ignitr-identity.md)), one line saying what ignitr is (an indie dev label for tools that help
   developers work with agents and infra), the work switch ([flow](../flows/work-night-switch.md)).
2. **Products.** One large card per product (Vibe Kit, Shards, indexed, Shiplog): name, tagline, status badge,
   install line with copy button (if any), links to the page and the repo or external site.
3. **Tools.** A dense list, one row per tool: name, one line, status, parent product (if any), repo.
   Rows read like a terminal listing.
4. **Archived.** Collapsed list of archived projects, if any.
5. **Footer.** GitHub, the person behind it (link to zuendorf.me), legal.

## Ordering

- Products first, then tools. Within each group: live, then preview, then by most recent release.
- Drafts never appear. Archived only in their own section.

## Status badges

| Status   | Badge                       | Meaning to the reader              |
| -------- | --------------------------- | ---------------------------------- |
| preview  | `preview` in accent outline | usable, may change                 |
| live     | `live` filled accent        | stable, has a release              |
| archived | `archived` muted            | kept for reference, not maintained |

## Empty states

- No products live yet: the products section shows one line ("first release soon") and a repo link.
- No tools: the section is hidden.
- The page never shows an empty card or a placeholder name.
