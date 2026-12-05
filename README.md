# intro

My personal site and portfolio: **https://zuendorf.me**.

A single page — hero, about, experience, selected work, contact — plus the legal
page. Built with Next.js (app router), React, Tailwind CSS 4 and shadcn/ui
components, deployed on Vercel.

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
pnpm build
```

`pnpm build` plus a look at the rendered page is the bar for every change; CI runs
the same build on push and PR.

## Structure

```
app/         routes: / (page.tsx), /legal, sitemap, robots, manifest, OG images
components/  nav, footer, experience accordion, project card, shadcn/ui primitives
data/        all site content
public/      fonts and images
```

## Author

Lennard Zündorf — [zuendorf.me](https://zuendorf.me) · [GitHub](https://github.com/LennardZuendorf)
