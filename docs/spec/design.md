---
type: hub
updated: 2026-12-26
---

# Design

Design principles and interface rules. The bullets describe zuendorf.me today; it becomes the Work mode of
[work and night](concepts/work-and-night.md), one neobrutalist system shared with ignitr.dev (Night mode).
Palettes stay on zuendorf.me only: [decision](decisions/palettes-stay-on-zuendorf.md).

- Source: design brief (E) and canvases `Final.dc.html` / `FinalProject.dc.html`.
- Tokens live once in `app/globals.css`: neutral base (light `#FAFAF9`, dark `#0C0C0C`) mapped to shadcn vars.
  Palettes (`.p-paper|mint|blueprint`, Mono default) override only `--accent`, `--accent-foreground`, `--grid`. No hard-coded colours outside tokens.
- Shape: radius 10/6/12, hard shadows 3/4/6px, 2px foreground borders, 1px `--line` separators.
- Type: Geist and Geist Mono via `next/font` (self-hosted); Newsreader italic for tile accents.
- Layout: home is one 680px column with a full-width hero grid; the project and tool rows break out to 1080; project pages are 1080 wide: header 780, banner full width, article 680 + sticky aside.
- Navbar floats 16px from the top; below 620px it becomes a fixed bottom bar and pages get 92px bottom padding.
- Hero: decoding name (real `<h1>` text), role line that fades through its phrases (pauses on hover, full list under reduced motion), animated grid that pauses off-screen; three cells next to the name stay lit as the site icon.
- Site icon: a 3×3 cell grid with three lit cells, black and white only. The favicon follows the system theme, the navbar icon follows the site theme.
- Tools: small cards without a media panel; the only colour is the corner square of the tool icon, and the tiles stay dark in both themes.
- Motion: rise/stagger load-in, scroll reveals, 150ms lift/press; all of it off under `prefers-reduced-motion`.
- A11y: labelled icon buttons, dialogs trap and return focus, decoration `aria-hidden`, text contrast ≥4.5:1 in every palette.
- Tiles size with container query units; padding and layout go on an inner box (see lessons).
