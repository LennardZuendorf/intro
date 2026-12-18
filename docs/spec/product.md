---
type: hub
updated: 2026-12-18
---

# Product

What the product is for and who uses it.

## Direction

- Two sites from one repo: zuendorf.me (personal site and CV, business focus, rarely changes) and
  ignitr.dev (indie dev products and tools, developer focus, changes often): [two sites](concepts/two-sites.md).
- One project catalogue feeds both sites and the GitHub profile README: [project catalogue](concepts/project-catalogue.md).
- Decisions: [two sites, one system](decisions/two-sites-one-system.md) ·
  [story here, product there](decisions/story-here-product-there.md) ·
  [subdomains redirect to paths](decisions/subdomains-redirect-to-paths.md) ·
  [monorepo in the profile repo](decisions/monorepo-in-profile-repo.md).

## zuendorf.me today

- Lennard Zündorf's personal site. Pitch: a product manager who builds. Readers are recruiters, peers and collaborators.
- Pages: home `/` (about, beliefs, now, projects, ticker, work, contact), `/projects/<slug>` articles, `/legal`, 404.
- Languages: English at `/`, German at `/de`. Every page exists in both, with its own title, description and canonical.
- Projects: indexed, Vibe Kit, Shards, Shiplog. A project appears only when its MDX sets `published: true`.
- Visitors pick a colour palette (Mono default) and light or dark theme; both persist.
- ⌘K command menu (bottom sheet on phones) for navigation, projects, palette and links.
- ignitr.dev points at this same site today; nothing checks the host.

## Open items (owner decides)

- Placeholders left in `content/home.ts` / `home.de.ts` (CHECK24 end year, earlier role, About personal line);
  the GitHub profile already names DIB Travel. Shiplog article is a placeholder.
- All projects are `published: false`; decide what launches.
- Legal text mentions Google Web Fonts, but fonts are self-hosted via `next/font`; check the wording.
- Which current projects (indexed, Shiplog) also get an ignitr.dev page; what `ship.ignitr.dev` runs on.
