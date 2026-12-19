---
type: concept
updated: 2026-12-19
---

# Night mode (proposal, owner picks accent)

Concrete tokens for ignitr.dev, the Night side of [work and night](work-and-night.md).
Same system as zuendorf.me (2px borders, hard shadows, visible grid); denser, sharper, dark only.

## Colour

| Token                       | Value     | Use                          | Contrast on bg / surface      |
| --------------------------- | --------- | ---------------------------- | ----------------------------- |
| `--background`              | `#0a0a0a` | page                         | –                             |
| `--card` (surface)          | `#121212` | cards, code blocks           | –                             |
| `--input` (line)            | `#2a2a2a` | 1px separators, grid         | 1.38 / 1.31 (decoration only) |
| `--foreground` / `--border` | `#e8e8e3` | text, 2px borders            | 16.11 / 15.24                 |
| `--muted-foreground`        | `#9a9a94` | secondary text               | 7.00 / 6.62                   |
| `--accent` A: acid          | `#c6ff3d` | badges, links, cursor, focus | 16.76 / 15.85                 |
| `--accent` B: amber         | `#ffb02e` | alternative to A             | 10.84 / 10.26                 |
| `--accent-foreground`       | `#0a0a0a` | text on accent fills         | 16.76 (A), 10.84 (B)          |

Ratios are WCAG 2 contrast ratios, computed from the hex values. Every text pair passes 4.5:1;
the line colour is never used for text.

## Type

- Geist Mono for headings, UI, labels and code; Geist for paragraphs longer than two lines.
- Scale (px): 12 label · 14 body-small · 16 body · 20 h3 · 28 h2 · 40 h1 (hero 56 on wide screens).
- Headings lowercase, tight tracking (-0.02em); labels uppercase, +0.06em.

## Shape

- Radius 0 everywhere.
- Shadows: hard offsets, foreground colour, no blur. Rest 2px, hover 4px, pressed 0 (element moves by the offset).
- Borders 2px foreground; separators 1px line colour; background grid 24px in line colour.

## Motion

- Type-on for the hero line, blinking block cursor in the accent, instant state changes (no fades on controls).
- 100ms press and hover; everything off under `prefers-reduced-motion` (cursor stays solid).

## Not in Night mode

- No palette picker, no light theme ([palettes decision](../decisions/palettes-stay-on-zuendorf.md)).
- Accent choice and wordmark: [open items](../questions/open-items.md).
