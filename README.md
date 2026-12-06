# intro

My personal site and portfolio: **https://zuendorf.me**.

A single page — hero, about, experience, selected work, contact — plus the legal
page, in a neobrutalist skin: hard 2px borders, offset shadows, bold type, one loud
accent. The header carries a pixel-grid animation (canvas, ~30fps, disabled under
`prefers-reduced-motion`).

## Stack

- Next.js 16.5 (app router, Turbopack) · React 19.3
- Tailwind CSS 4.3 with design tokens only — no component theme package
- shadcn-style primitives on Radix (`button`, `card`, `badge`, `accordion`,
  `dropdown-menu`, `separator`, `tabs`), styled from the neobrutalism token set
- next-themes for light/dark, deployed on Vercel

## Content lives in `data/`

| File               | What it holds                              |
| ------------------ | ------------------------------------------ |
| `data/site.ts`     | site metadata, nav items, external links   |
| `data/about.ts`    | intro copy, skills, experience, tech stack |
| `data/projects.ts` | the selected-work cards                    |

Editing a job, project or link is a change to those files and nothing else.

## Local development

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm lint
pnpm run format:check
pnpm build
```

`pnpm build` plus a look at the rendered page is the bar for every change; CI runs
lint, format check and build on push and PR.

## Structure

```
app/         routes: / (page.tsx), /legal, 404, sitemap, robots, manifest, OG images
components/  nav, footer, pixel-grid, experience accordion, project card, ui/*
data/        all site content
public/      fonts and images
```

## Author

Lennard Zündorf — [zuendorf.me](https://zuendorf.me) · [GitHub](https://github.com/LennardZuendorf)
