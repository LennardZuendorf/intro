---
type: hub
updated: 2026-12-10
---

# Product

What the product is for and who uses it.

- zuendorf.me: Lennard Zündorf's personal site. Pitch: a product manager who builds. Readers are recruiters, peers and collaborators.
- Pages: home `/` (about, beliefs, now, projects, ticker, work, contact), `/projects/<slug>` articles, `/legal`, 404.
- Languages: English at `/`, German at `/de`. Every page exists in both, with its own title, description and canonical.
- Projects: indexed, Vibe Kit, Shards, Shiplog. A project appears only when its MDX sets `published: true`.
- Visitors pick a colour palette (Mono default) and light or dark theme; both persist.
- ⌘K command menu (bottom sheet on phones) for navigation, projects, palette and links.

## Open items (owner decides)

- Placeholders left in `content/home.ts` / `home.de.ts` (CHECK24 end year, earlier role, About personal line); Shiplog article is a placeholder.
- All projects are `published: false`; decide what launches.
- Legal text mentions Google Web Fonts, but fonts are self-hosted via `next/font`; check the wording.
