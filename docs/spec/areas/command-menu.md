---
type: area
updated: 2026-12-23
code:
  - components/command-menu.tsx
  - hooks/use-media.ts
  - components/locale-provider.tsx
---

# Command menu

The ⌘K / Ctrl K menu, opened from the keyboard, the navbar button, or "Menu" on phones.

- `CommandMenuProvider` (in the `[lang]` layout) owns open state and the page: root, palette, language.
- Built on cmdk; on phones (`usePhone`, `hooks/use-media.ts`) it renders as a vaul bottom sheet, otherwise a dialog.
- Root groups: Go to (article `h2[id]` headings on a project page, home sections elsewhere),
  Projects (only linkable ones), Elsewhere (GitHub, LinkedIn), Actions (copy email, theme, palette, language).
- Language entries use `otherHref` from `LocaleProvider`, which keeps the current page.
- Search aliases per locale come from `ui.menu.aliases`.

## Gotchas

- `usePathname` returns the internal `/en` path; `otherHref` relies on `stripLocale` stripping both locales
  (lessons: usePathname returns the rewritten internal path).
- With no linkable projects the Projects group must not appear (covered by `e2e/no-projects.prod.spec.ts`).

In the target: the menu shell moves to `packages/ui`; each app supplies its own entries
(ignitr.dev without palette and language).
