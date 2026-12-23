---
type: area
updated: 2026-12-23
code:
  - app/[lang]/page.tsx
  - components/hero-grid.tsx
  - components/name-decode.tsx
  - components/typing-line.tsx
  - components/section-heading.tsx
  - components/project-grid.tsx
  - components/project-tile.tsx
  - components/ticker.tsx
  - components/copy-button.tsx
  - components/navbar.tsx
  - components/footer.tsx
  - content/home.ts
  - content/home.de.ts
  - lib/project-visibility.ts
---

# Home

The one-column home page of zuendorf.me at `/` and `/de`.

- `app/[lang]/page.tsx` renders hero (`HeroGrid`, `NameDecode` with a real `<h1>`, `TypingLine`),
  intro and live status, then sections about, beliefs, now, projects, ticker, work, contact.
- Copy comes from `getHome(lang)` (`content/home.ts`, `content/home.de.ts`); labels from `getUI(lang)`.
- Emits Person JSON-LD (Fullstack Product Manager, DIB Travel, Uppsala) and `generateMetadata`
  with canonical and the en/de/x-default hreflang set.
- Navbar floats on desktop and becomes a bottom bar under 620px; footer holds the language link.

## Projects on the home page

- `getAllProjects(lang).map(toSummary)` gives every project with a `linkable` flag.
- `hasLinkableProjects` decides whether the projects section exists at all; `homeSections()`
  drops "projects" from navbar and command menu when nothing is linkable. Today no project is
  published, so production shows no project surface at all.
- Navbar and command menu get only `linkable` projects. The home grid gets all of them once any is linkable,
  so unpublished names then show as "soon" cards.

## Gotchas

- Tiles size with container query units: padding and layout go on an inner box (lessons: container query units).
- Home copy is not covered by the content gate (lessons: content gate misses home placeholders).

In the target: `apps/intro`; hero and tiles stay there, the navbar shell moves to `packages/ui`, project facts to `packages/catalogue`.
