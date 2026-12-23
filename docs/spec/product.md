---
type: hub
updated: 2026-12-23
---

# Product

What the product is for and who uses it.

## Direction (concept, not built)

- Two sites from one repo: zuendorf.me (personal site and CV, business focus, rarely changes) and
  ignitr.dev (indie dev products and tools, developer focus, changes often): [two sites](concepts/two-sites.md).
- One project catalogue feeds both sites and the GitHub profile README: [project catalogue](concepts/project-catalogue.md).
- Decisions: [two sites, one system](decisions/two-sites-one-system.md) ·
  [story here, product there](decisions/story-here-product-there.md) ·
  [subdomains redirect to paths](decisions/subdomains-redirect-to-paths.md) ·
  [monorepo in the profile repo](decisions/monorepo-in-profile-repo.md) ·
  [ignitr.dev catalogue scope](decisions/ignitr-catalogue-scope.md).

## zuendorf.me today

- Lennard Zündorf's personal site. Pitch: a product manager who builds. Readers are recruiters, peers and collaborators.
- English at `/`, German at `/de`; every page exists in both, with its own title, description and canonical.
- Projects (indexed, Vibe Kit, Shards, Shiplog) appear only when published; launch is without projects,
  then all four stories publish (Shiplog's story still to be written).
- [Home](areas/home.md): one-column home page, its sections, project surfaces hidden while nothing is published.
- [Project pages](areas/project-pages.md): shared `/projects/<slug>` template, pre-rendering, the published gate.
- [Legal](areas/legal.md): imprint and privacy, per-locale metadata, listed third parties.
- [Command menu](areas/command-menu.md): ⌘K menu and phone bottom sheet, language, palette and theme actions.

## ignitr.dev and zuendorf.me (target)

- [ignitr.dev index](concepts/ignitr-index.md): home page sections, ordering, status badges, empty states.
- [Product landing page](concepts/ignitr-landing-page.md): Vibe Kit, Shards, indexed, Shiplog, section by section.
- [Tool page](concepts/ignitr-tool-page.md): proxy (rproxy), mesh, pytest-bench-action, remote (draft).
- [CV page](concepts/cv-page.md): `/cv` and `/de/cv`, data source, print rules.
- [Work ↔ night switch](flows/work-night-switch.md): crossing between the sites, path mapping, what the e2e asserts.
- [Subdomain redirect](flows/subdomain-redirect.md): `*.ignitr.dev` to a page, the map, status codes, DNS exceptions.
- [Project lifecycle](flows/project-lifecycle.md): idea → catalogue → ignitr page → story → profile README → release → archive.

## Open items

- Release per app: decided in M1 ([proposal](platform/release-per-app.md), #57). No other owner decisions are open;
  new ones go into a GitHub issue labelled `decision`.
