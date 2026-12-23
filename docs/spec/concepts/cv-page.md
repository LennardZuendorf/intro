---
type: concept
updated: 2026-12-23
---

# CV page

zuendorf.me as the CV: `/cv` (English) and `/de/cv` (German). Replaces today's `/cv` redirect to
LinkedIn. Part of [two sites](two-sites.md), Work mode.

## Sections

1. **Header.** Name, title, location, contact links (email, LinkedIn, GitHub, zuendorf.me).
2. **Profile.** Two or three sentences, the same pitch as the home page.
3. **Experience.** Role, company, place, dates, two to four outcome bullets each; newest first.
4. **Education.** Degree, school, exchange, dates.
5. **Skills.** Grouped (product, engineering, tools); no ratings or bars.
6. **Languages.** Language and level.
7. **Selected projects.** Up to three published projects, one line each, linking to their stories.
8. **Footer.** "Last updated" date and a download/print control.

## Data source

- The same content as the home page's work and about sections, so home and CV never disagree.
  CV-only fields (education, languages, skills) live next to the home content in both languages.
- Projects come from the published stories; unpublished projects never appear.

## Print rules

- A4 portrait, at most two pages in both languages; a check fails the build if it grows past two.
- Print hides navbar, switch, command menu, motion, grid and shadows; black on white, no palette.
- Links print as text with their URL; no page break inside an experience entry.
- The screen version keeps the Work look with the visitor's palette; light/dark follows the system from M7.
