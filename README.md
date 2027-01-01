<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/zuendorf-icon-dark.svg">
  <img src="docs/assets/zuendorf-icon-light.svg" width="72" height="72" alt="">
</picture>

# zuendorf.me

**The personal site of Lennard Zündorf, in English and German.**

[Site](https://zuendorf.me) · [Develop](#develop) · [Content](#content) · [Release](#release) · [Spec](docs/spec/README.md)

</div>

This is the source of [zuendorf.me](https://zuendorf.me): a home page, project articles and a legal page, each in
English at `/` and German at `/de`. It runs on Next.js, React and Tailwind, with hand-written neobrutalist components.
Visitors choose a colour palette and a light or dark theme, and ⌘K opens a command menu.

The repository is a pnpm workspace:

| Folder        | What it holds                                                                                                    |
| ------------- | ---------------------------------------------------------------------------------------------------------------- |
| `apps/intro`  | zuendorf.me: pages, content, languages and everything tied to Next.js                                            |
| `packages/ui` | `@zuendorf/ui`: colours, styles, components and small helpers for more than one site. It must not import Next.js |

There is no database and no CMS. All text lives in this repository, and Vercel hosts the site.

## Develop

You need Node.js 22.18+ or 24.11+ and [pnpm](https://pnpm.io). [Vite+](https://viteplus.dev) comes with the dependencies, so a
global `vp` is optional. No environment variables are required.

```bash
pnpm install
pnpm dev
```

Open <http://localhost:3000>. The dev server also shows project articles that are not published.

Before you open a pull request, run what CI runs:

```bash
pnpm lint      # format, lint and type check (vp check); `pnpm format` fixes what it can
pnpm test      # unit tests (vp test)
pnpm build
```

The browser tests build the site twice, once with and once without unpublished projects:

```bash
pnpm --filter intro exec playwright install chromium   # once
pnpm test:e2e
```

Git hooks (`.vite-hooks/`) install with the dependencies. A commit fixes format and lint on the staged files (`vp staged`);
a push runs `vp check` and a build. One file, `vite.config.ts`, configures format, lint, tests and the staged check.

## Content

Paths are relative to `apps/intro` unless they start with `packages/`.

| What                                    | Where                                                                              |
| --------------------------------------- | ---------------------------------------------------------------------------------- |
| Home page text                          | `content/home.ts` (English), `content/home.de.ts` (German)                         |
| Labels and other interface text         | `content/ui.en.ts`, `content/ui.de.ts`                                             |
| Project articles                        | `content/projects/<slug>.mdx` (English), `<slug>.de.mdx` (German)                  |
| Colours, palettes and motion            | `packages/ui/src/styles`; the palette list is in `packages/ui/src/lib/palettes.ts` |
| Short links such as `/github` and `/cv` | `next.config.mjs`                                                                  |
| Language routing                        | `proxy.ts`                                                                         |
| GitHub profile banner                   | `lib/readme-banner.ts`                                                             |

The site serves the banner of the GitHub profile README at `/readme.svg` and `/readme-dark.svg`. It takes the name and
the role list from `content/home.ts`.

### Publish a project

1. Write `content/projects/<slug>.mdx`, and `<slug>.de.mdx` for German. Without the German file, `/de` shows the English
   article. `lib/projects.ts` checks the front matter and lists every field.
2. Replace every `[…]` placeholder.
3. Set `published: true` in both files.

Until then the article appears only in `pnpm dev`, or in a build with `SHOW_UNPUBLISHED=1`. While no project is
published, the building section on the home page shows cards that link out, and the menu has no project entries.

`pnpm build` fails if a published article still has a placeholder. It does not check `content/home*.ts`, so read those
yourself.

## Release

Vercel builds a preview for every branch. To put `main` live, publish a GitHub release:

```bash
gh release create <tag> --generate-notes
```

The [`Release`](.github/workflows/release.yml) workflow checks that the tag is on `main`, then moves the `production`
branch to it. Vercel deploys that branch.

**This depends on two Vercel settings.** Settings → Build and Deployment → Root Directory must be `apps/intro`, with
files outside it included. Settings → Environments → Production → Branch Tracking must be `production`.
If it is `main`, every merge goes live at once.

To roll back, move `production` to an older tag, or promote an earlier deployment in Vercel:

```bash
gh workflow run release.yml -f ref=<older tag>
```

## Documentation

- [Spec](docs/spec/README.md): what the site is for, how it is built and why. Check it with `vibe-spec validate --strict`.
- [Design](docs/spec/design.md): tokens, type, layout, motion and accessibility rules.
- [Tech](docs/spec/tech.md): routing, metadata and the content check.

## Contributing

Found a mistake or a broken page? [Open an issue](https://github.com/LennardZuendorf/intro/issues). Pull requests go to
`main`.
