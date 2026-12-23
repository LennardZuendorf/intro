---
type: concept
updated: 2026-12-23
---

# UI package

`packages/ui`: the shared neobrutalist system. Modes: [work and night](work-and-night.md).

## Token layers

1. `base.css`: shape, shadow, border, motion keyframes, reduced-motion rules, `@theme inline` mapping to
   shadcn-style vars. No colours.
2. `mode-work.css`: `.mode-work` light and `.mode-work.dark` colours (today's `:root` / `.dark`).
3. `mode-night.css`: `.mode-night` colours, radius 0, mono-first type.
4. `palettes.css`: `.p-paper|mint|blueprint` (and their `.dark` variants). Only valid under `.mode-work`
   ([decision](../decisions/palettes-stay-on-zuendorf.md)); selectors are scoped `.mode-work.p-*`.

Each app sets its mode class on `<html>` once in its root layout; components never read the mode.

## Consumption (Tailwind 4)

```css
/* apps/<app>/app/globals.css */
@import 'tailwindcss';
@import '@zuendorf/ui/base.css';
@import '@zuendorf/ui/mode-work.css'; /* or mode-night.css */
@import '@zuendorf/ui/palettes.css'; /* intro only */
@source '../../../packages/ui/src'; /* so Tailwind sees classes used in package components */
```

Package name `@zuendorf/ui`, workspace dependency (`workspace:*`), shipped as TS source; apps add it to
`transpilePackages` in `next.config.mjs`. Verify in M0 that Turbopack picks up the `@source` path.

## Exports

- Primitives: `Button`, `Card`, `Dialog`, `Tabs`, typography (from `components/ui/*` today).
- `cn` (from `lib/utils.ts`), `PALETTES`, `paletteBootScript` (from `lib/palettes.ts`).
- `NavShell` (floating bar, bottom bar under 620px) , `CommandMenu` shell (entries come from the app)
  and `ModeSwitch` (work ↔ night link, M7).

## Fonts

`next/font` must run inside an app, so the package exports font _variables_ only
(`--font-geist`, `--font-geist-mono`, `--font-serif`). Each app keeps an `app/fonts.ts`; intro loads
Geist, Geist Mono and Newsreader, ignitr loads Geist Mono and Geist.

## Stays in the app

Page sections, hero and hero grid, project tiles, command menu content, i18n, metadata, OG images.
Rule of thumb: used by one site → stays in that app; used by both → moves into the package.
