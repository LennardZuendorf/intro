---
type: area
updated: 2026-12-19
code:
  - app/[lang]/legal/page.tsx
  - app/[lang]/legal/layout.tsx
---

# Legal

Imprint and privacy policy at `/legal` and `/de/legal`, required for a site run from the EU.

- One page with tabs (English, German labels in German); content objects per language live in the page file.
- Names the operator and contact address, Vercel as host (analytics and speed insights),
  and the Swedish authority IMY. No Google Fonts section: fonts are self-hosted via `next/font`.
- `generateMetadata` gives each locale its own title, description and canonical;
  robots `index: true, follow: false`.

## Gotchas

- Localized pages need `generateMetadata`, not a static `metadata` export (lessons: static metadata on a localized page).
- Any new third party (fonts, analytics, embeds) must be added here before it ships.

In the target: `apps/intro`. ignitr.dev needs its own legal page (same operator), not a shared one.
