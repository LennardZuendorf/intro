---
type: flow
updated: 2026-12-23
---

# Work ↔ night switch

How a visitor crosses between zuendorf.me (Work) and ignitr.dev (Night). Concept:
[work and night](../concepts/work-and-night.md).

## From zuendorf.me (work → night)

1. The visitor sees a "night" control in the navbar (and in the ⌘K menu).
2. Selecting it opens ignitr.dev in the same tab.
3. Landing page:
   - on a project story with an ignitr.dev page → that product or tool page;
   - anywhere else (home, CV, legal, a story with no ignitr.dev page) → the ignitr.dev home.
4. German pages land on the English ignitr.dev page; ignitr.dev has no German.

## From ignitr.dev (night → work)

1. The visitor sees a "work" control in the navbar.
2. Landing page:
   - on a product or tool page whose project has a published story → that story;
   - anywhere else → the zuendorf.me home in English.

## Mapping rules

- The counterpart comes from the [project catalogue](../concepts/project-catalogue.md): one entry
  links its story and its ignitr.dev page. No hand-kept path table.
- An unpublished story or a draft ignitr.dev page counts as "no counterpart".
- The switch is a plain link: it works without JavaScript and opens nothing new.
- The palette choice stays on zuendorf.me, where light/dark follows the system; ignitr.dev ignores both.

## What the e2e asserts

- zuendorf.me home → ignitr.dev home; ignitr.dev home → zuendorf.me home.
- A published story → its product page, and back.
- A German page → the English ignitr.dev counterpart.
- A page with no counterpart → the other home, never a 404.
- The control is keyboard-reachable with a visible label in both modes.
