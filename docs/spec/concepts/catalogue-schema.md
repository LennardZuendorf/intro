---
type: concept
updated: 2026-12-21
---

# Catalogue schema

The shape of `packages/catalogue`, the one list of projects behind both sites and the profile README.
Concept: [project catalogue](project-catalogue.md).

## Layout

```
packages/catalogue/
  src/schema.ts       zod schema + types
  src/data.ts         the entries (one array, facts only)
  src/index.ts        getters below; validates data once at import
  tests/catalogue.test.ts
```

## Entry (zod)

| Field             | Type                                          | Notes                                                                             |
| ----------------- | --------------------------------------------- | --------------------------------------------------------------------------------- |
| `slug`            | `string`, kebab-case                          | unique; used in paths and subdomains                                              |
| `name`, `tagline` | `string`                                      | tagline ≤ 70 chars, no version numbers                                            |
| `kind`            | `'product' \| 'tool'`                         | product → `/<slug>`, tool → `/tools/<slug>`                                       |
| `parent`          | `string?`                                     | tools only; must be the slug of a `product`                                       |
| `status`          | `'idea' \| 'preview' \| 'live' \| 'archived'` | `idea` is never rendered                                                          |
| `sites`           | `('intro' \| 'ignitr' \| 'readme')[]`         | where it appears; non-empty                                                       |
| `repo`            | `url?`                                        | GitHub URL                                                                        |
| `site`            | `url?`                                        | external product site (indexed.sh, ship.ignitr.dev)                               |
| `install`         | `string?`                                     | one copyable line                                                                 |
| `stack`           | `string[]`                                    |                                                                                   |
| `since`           | `string`                                      | `YYYY` or `YYYY-MM`                                                               |
| `subdomain`       | `boolean`                                     | default `true` for ignitr entries; `false` when it runs its own app (e.g. `ship`) |

Cross-entry rules (`superRefine` on the array): slugs unique; `parent` exists and is a product;
products have no `parent`; a `tool` on `ignitr` has a `repo`; a `product` on `ignitr` has a `repo` or a `site`; no slug collides with a reserved
ignitr path (`tools`, `api`, `_next`, `www`).

## Exports

- `catalogue`: all entries, validated, sorted by `since` (newest first).
- `getProducts(site)`, `getTools(site)`, `getEntry(slug)`, `getToolsOf(product)`.
- `pathOf(entry)`: `/<slug>` or `/tools/<slug>` on ignitr.dev.
- `redirectMap()`: `{ [subdomain]: path }` for the ignitr proxy ([decision](../decisions/subdomains-redirect-to-paths.md)).
- `readmeData()`: entries with `readme` in `sites`, for the [profile README](profile-readme.md).

Stories stay as MDX in `apps/intro`; their front matter keeps only story fields and a `slug` that must
exist in the catalogue (checked by the content gate). Facts such as `stack`, `repo` and `status` leave the MDX.

## Tests

Schema accepts the real data; each cross-entry rule has a failing fixture; `redirectMap` skips
`subdomain: false`; `pathOf` matches the routes the ignitr app builds.
