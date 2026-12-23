# zuendorf.me

Source of [zuendorf.me](https://zuendorf.me), Lennard Zündorf's personal site: Next.js 16, React 19, Tailwind 4,
hand-written neobrutalist primitives, English and German.

## Where this is going

This is a concept, not built yet: one monorepo that serves two sites from one design system.

| Site            | For                                                                                                                                     | Look                                                | Changes |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- | ------- |
| **zuendorf.me** | recruiters, peers: personal site and CV                                                                                                 | neobrutalist **Work** mode, paper, palettes, EN/DE  | rarely  |
| **ignitr.dev**  | developers: landing pages for Vibe Kit, Shards, indexed and Shiplog, small pages for proxy, mesh and pytest-bench-action (remote later) | neobrutalist **Night** mode, terminal-dark, English | often   |

A work ↔ night switch links the two. Product facts live once in a shared catalogue that also generates the
GitHub profile README. The toolchain moves to [Vite+](https://viteplus.dev) (`vp`) while both apps stay on Next.js,
and the whole repo then moves into [`LennardZuendorf/LennardZuendorf`](https://github.com/LennardZuendorf/LennardZuendorf),
where the root README becomes the profile README.

- Concept and decisions: [`docs/spec/product.md`](docs/spec/product.md), [`docs/spec/concepts/`](docs/spec/concepts/), [`docs/spec/decisions/`](docs/spec/decisions/)
- Milestones M0–M8: [`docs/spec/plan.md`](docs/spec/plan.md)
- Tracking issue: [#33](https://github.com/LennardZuendorf/intro/issues/33)

Target layout:

```
apps/intro/            zuendorf.me
apps/ignitr/           ignitr.dev
packages/ui/           tokens (Work + Night), primitives
packages/catalogue/    project facts for both sites and the profile README
docs/                  development guide and spec
```

## Develop (today)

```bash
pnpm install
pnpm dev            # unpublished project pages render here
pnpm build          # fails if a published project still has a [placeholder]
pnpm test           # vitest
pnpm test:e2e       # Playwright, builds with SHOW_UNPUBLISHED=1
pnpm lint && pnpm format:check && pnpm exec tsc --noEmit
```

## Content

- Home copy: `content/home.ts` (English), `content/home.de.ts` (German); UI strings in `content/ui.*.ts`.
- Projects: `content/projects/<slug>[.de].mdx`, front matter checked by zod (`lib/projects.ts`).
  Set `published: true` once every `[…]` placeholder is replaced; until then it shows only in `pnpm dev` or a build with `SHOW_UNPUBLISHED=1`.
- Tokens, palettes (`.p-*`) and motion live once in `app/globals.css`.

## Spec

The spec root is [`docs/spec/`](docs/spec/README.md), managed with vibe. Check it with `vibe-spec validate --strict`.

## Releasing

Today every merge to `main` deploys production. The release flow below is set up in the repo but not active: it
needs the one-time setting, after which `main` is staging and only a release changes production.

To release, publish a GitHub Release on a tag (`gh release create v2.1.0 --generate-notes`, or the Releases page). The
`Release` workflow then moves the `production` branch to that tag, and Vercel deploys it.
One-time setting (not done yet): create the `production` branch, then in the Vercel project: Settings, Environments, Production, Branch Tracking = `production`.
Roll back by publishing a release on an older tag, or promote an earlier deployment in Vercel.
