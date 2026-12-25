---
type: hub
updated: 2026-12-25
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

- Lennard Zündorf's personal site. Pitch: a Fullstack Product Manager, who goes further into the business and further into the code. Readers are recruiters, peers and collaborators.
- Pages: home `/` (now, about with principles, building, work, contact), `/projects/<slug>` articles, `/legal`, 404.
- Languages: English at `/`, German at `/de`. Every page exists in both, with its own title, description and canonical.
- Projects: indexed, Vibe Kit, Shards, Shiplog. A project appears only when its MDX sets `published: true`;
  with none published, the building section shows cards that link out (indexed.sh, GitHub)
  instead of the project grid, and the project menu entries are hidden. Launch is without projects.
- Visitors pick a colour palette (Mono default) and light or dark theme; both persist.
- ⌘K command menu (bottom sheet on phones) for navigation, projects, palette and links.
- ignitr.dev points at this same site today; nothing checks the host.

## Open items (owner decides)

- Which projects to publish on zuendorf.me; the Shiplog article is still a placeholder.
- Which current projects (indexed, Shiplog) also get an ignitr.dev page; what `ship.ignitr.dev` runs on.
