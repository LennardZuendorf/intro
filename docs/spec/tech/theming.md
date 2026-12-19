---
type: tech
updated: 2026-12-19
applies:
  - app/globals.css
  - app/fonts.ts
  - lib/palettes.ts
  - components/provider-theme.tsx
  - components/ui/*.tsx
---

# Theming

Light/dark theme plus colour palettes, all driven by classes on `<html>` and CSS tokens.

- Tokens live once in `app/globals.css`, mapped to shadcn variable names; `.dark` overrides the base.
- Palettes: `mono` (default, no class), `paper`, `mint`, `blueprint` (`lib/palettes.ts`). A palette class
  `.p-<id>` changes only `--accent`, `--accent-foreground` and `--grid`.
- `paletteBootScript` runs inline in `<head>` before paint, reads `localStorage.palette` and sets the class,
  so the saved palette never flashes.
- `Provider` (`components/provider-theme.tsx`): next-themes with `attribute='class'`, `defaultTheme='system'`;
  `usePalette()` reads the class through `useSyncExternalStore` and `setPalette` writes class and storage.
- Fonts via `next/font` (self-hosted): Geist, Geist Mono, Newsreader italic for tile accents.
- Primitives in `components/ui/` (button, card, dialog, tabs, typography) are hand-written neobrutalist:
  2px borders, hard shadows, press/lift states, all on tokens.

## Invariants

- No colour outside tokens; a new palette adds one `.p-*` block and one `PALETTES` entry.
- Text contrast ≥4.5:1 in every palette, light and dark.
- `viewport.themeColor` in the `[lang]` layout matches the light and dark base colours.

In the target: tokens and primitives move to `packages/ui` as `.mode-work` (with palettes and dark) and
`.mode-night` (ignitr.dev, dark only, no palettes).
