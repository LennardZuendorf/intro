---
type: hub
updated: 2026-12-18
---

# Design

Design principles and interface rules. The bullets describe zuendorf.me today; it becomes the Work mode of
[work and night](concepts/work-and-night.md), one neobrutalist system shared with ignitr.dev (Night mode).
Palettes stay on zuendorf.me only: [decision](decisions/palettes-stay-on-zuendorf.md).

- Source: design brief (E) and canvases `Final.dc.html` / `FinalProject.dc.html`.
- Tokens live once in `app/globals.css`: neutral base (light `#FAFAF9`, dark `#0C0C0C`) mapped to shadcn vars.
  Palettes (`.p-paper|mint|blueprint|blush|lilac`) override only `--accent`, `--accent-fg`, `--grid`. No hard-coded colours outside tokens.
- Shape: radius 10/6/12, hard shadows 3/4/6px, 2px foreground borders, 1px `--line` separators.
- Type: Geist and Geist Mono via `next/font` (self-hosted).
- Layout: home is one 640px column with a full-width hero grid; project pages use header 780, media 1040, article 680 + sticky aside.
- Navbar floats 16px from the top; below 620px it becomes a fixed bottom bar and pages get 72px bottom padding.
- Hero: decoding name (real `<h1>` text), typing role line, animated grid that pauses off-screen.
- Motion: rise/stagger load-in, scroll reveals, 150ms lift/press; all of it off under `prefers-reduced-motion`.
- A11y: labelled icon buttons, dialogs trap and return focus, decoration `aria-hidden`, text contrast ≥4.5:1 in every palette.
- Tiles size with container query units; padding and layout go on an inner box (see lessons).
