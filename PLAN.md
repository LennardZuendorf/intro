# Plan: rework zuendorf.me into a Fumadocs (MDX) site

Status: plan only, no code written. Source design: the "zuendorf.me — final design (E)" canvas
(`Final.dc.html` = Home, `FinalProject.dc.html` = Project page "indexed").

## 1. What the design asks for

**Home (one scrolling page):** floating pill nav (About / Projects / Work / Contact, GitHub, LinkedIn,
⌘K, palette picker, theme toggle, scroll-progress line) → hero (scramble-in name, rotating
"Product manager who builds/…" line, interactive grid bg, "Stockholm · DIB Travel" live dot) →
About (+ 3 numbered principles) → Now (3 bullets) → Projects (3 cards with CSS-art tiles,
hover "peek" panel, "Also on my mind" marquee) → Work (timeline, link to LinkedIn) → Contact
(mail + copy button) → footer (© + Legal).

**Project page:** breadcrumb, tags (type/status/year), big title, lede, CTA buttons, hero tile,
article with H2 sections (problem / what I built / how it works / decisions / learned / next),
sticky facts card (status, role, stack, works-with, since + links), "On this page" TOC, prev/next
project nav.

**System:** neo-brutalist look (2px ink borders, hard offset shadows, dot-grid), Geist + Geist Mono,
light/dark × 6 accent palettes (mono, paper, mint, blueprint, blush, lilac), ⌘K command menu
(go-to, projects, external links, palette, copy email, toggle theme), reduced-motion respected,
mobile: nav docks to the bottom, palette becomes a bottom sheet.

## 2. Where we are today

- Next 16.0.10 / React 19.0.0 / Tailwind v4 / pnpm / shadcn+Radix; a single "coming soon" `app/page.tsx`,
  `Nav` returns `null`, a 527-line hand-written `app/legal/page.tsx`.
- Stale: README (Next 13 + Contentlayer), `data/about.ts` (CHECK24 as "current", unused tech stack),
  `data/site.ts` navItems pointing at `/projects`, `/about` which don't exist, `vercel.json`
  (`npm install` in a pnpm repo), `sitemap.ts`, ~20 unused shadcn components + Radix deps,
  fonts (Lato / League Spartan / Roboto Mono) that the design drops.
- `/cv` redirects to `/docs/cv.pdf` but `public/docs/` does not exist (broken today).

## 3. Key architecture decision: how to use Fumadocs

Fumadocs is a docs framework; this is a portfolio. Use its **content layer, not its docs chrome**:

| Use | Skip |
|---|---|
| `fumadocs-mdx` (typed collections, frontmatter schema via zod, `.source` generation, Next plugin) | `DocsLayout` sidebar/shell |
| `fumadocs-core` (`loader`, `getPages`, TOC extraction, `rehype-code` shiki, heading slugs, `llms.txt` helpers) | Stock fumadocs theme as the site look |
| `fumadocs-ui` pieces à la carte: `RootProvider` (theme), `CodeBlock`, `Callout`/`Cards`-style MDX components, TOC primitives | `DocsPage` default layout |

The project page *is* a `DocsPage`-shaped thing (MDX body + TOC + metadata), but wrapped in our own layout.
Fumadocs-ui's `--color-fd-*` variables get mapped to the design tokens so its Callout/CodeBlock/TOC inherit the look.

## 4. Target structure

```
content/
  projects/{indexed,vibe-kit,shards}.mdx   # frontmatter + article (H2 sections become TOC)
  home/{about,now,work,contact}.mdx        # home sections as MDX → editable without touching TSX
  legal.mdx                                # migrated from app/legal/page.tsx
source.config.ts                           # defineCollections: projects (zod schema), home, pages
lib/source.ts                              # loader() for projects + helpers (ordered list, prev/next)
app/
  layout.tsx                               # fonts, RootProvider, PaletteProvider, JSON-LD, analytics
  page.tsx                                 # Home: composes sections
  projects/[slug]/page.tsx                 # generateStaticParams + generateMetadata
  projects/page.tsx                        # redirect → /#projects
  legal/page.tsx                           # renders legal.mdx
  llms.txt/route.ts, llms-full.txt         # optional; fits the agent-tooling story
  sitemap.ts, robots.ts, opengraph-image.tsx   # driven by source
components/
  shell/   nav-pill, command-menu, palette-picker, theme-toggle, footer, scroll-progress
  home/    hero (scramble, rotating word, grid bg), section, now-list, work-timeline, copy-email, marquee
  project/ project-card, peek-panel, project-header, facts-card, toc, prev-next
  tiles/   indexed-tile, vibe-tile, shards-tile + registry keyed by frontmatter `tile`
  mdx/     mdx-components.tsx  (Callout "Why I built it", Rows/Row, Terminal, Figure, links)
```

**Project frontmatter schema** (zod): `title, description (lede), status, version?, since, kind,
tags[], role, stack[], worksWith[], links[{label,url,primary?}], tile (indexed|vibe|shards),
order, draft?`. Everything the facts card, card grid, peek panel, command menu, sitemap and
metadata need comes from here — one source of truth (today the design duplicates it in 4 places).

## 5. Phases

**Phase 0 — Hygiene (small PR).** Exact list in section 8. Remove dead components/deps and stale data, fix
`vercel.json` to pnpm, rewrite README, decide the `/cv` file (add `public/docs/cv.pdf` or repoint),
**bump react/react-dom to 19.2.x** (required by fumadocs peers, see section 8).
*Done when:* `pnpm lint && pnpm build` green, no unused deps (`knip`/manual check).

**Phase 1 — Fumadocs foundation.** Add `fumadocs-core`, `fumadocs-ui`, `fumadocs-mdx` (+ `@types/mdx`);
`source.config.ts`, `next.config.mjs` wrapped with `createMDX()` (keep redirects; verify behaviour with
the existing `turbopack: {}`), `lib/source.ts`, `mdx-components.tsx`, `postinstall: fumadocs-mdx`,
gitignore `.source/`, eslint/prettier ignores, CI step order. Render one throw-away MDX page end to end.
*Done when:* dev + production build render an MDX page with TOC and highlighted code.

**Phase 2 — Design system port.** Replace `globals.css` tokens with the canvas variables
(`--bg --card --fg --muted --line --soft --dot --accent --accent-fg`, radii 10/6), palette via
`data-palette` on `<html>` + `next-themes` for dark (persisted, no flash), map to `--color-fd-*`.
Fonts via `next/font`: Geist + Geist Mono globally; Space Grotesk and JetBrains Mono loaded only by the
Vibe tile. Build primitives: `.btn`, `.tag`, `.media`, `.facts`, hard-shadow/press interactions.
*Done when:* a token/primitive demo page matches the artboard in all 12 theme combos at WCAG AA.

**Phase 3 — Shell.** Nav pill (sliding hover highlight, scroll-progress via `animation-timeline`
with fallback, mobile bottom dock), palette picker popover, theme toggle, command menu (client
component; project/page entries generated server-side from `source`, so no search index needed
for ~3 projects; ⌘K / Ctrl-K, arrows/enter/esc, focus trap, bottom sheet on mobile), footer.
*Done when:* keyboard-only walkthrough works; focus is returned on close.

**Phase 4 — Home.** Sections as server components reading `content/home/*.mdx`; client islands only
for hero scramble/word rotation/grid, peek panel, copy email, reveal-on-scroll (IntersectionObserver,
disabled under `prefers-reduced-motion`). Tiles ported as React/CSS (replace the `/_blob/…` grain
image with a small committed PNG/SVG in `public/img/tiles/`). Move project card data to frontmatter.
*Done when:* page is fully readable with JS disabled; CLS ≈ 0; matches artboard at 1280 and 390.

**Phase 5 — Project pages.** `projects/[slug]` with header, hero tile, MDX article (Callout, Rows,
Terminal block with copy), sticky facts card, TOC with scroll-spy (desktop left rail ≥1140px as in the
design / "On this page" in aside), prev/next ordered by `order`. Write the three articles from the
design copy (indexed is complete; Vibe Kit and Shards are stubs in the design, so they ship as
`draft: true` until written, and cards link only to published ones).
*Done when:* `/projects/indexed` matches `FinalProject`; drafts excluded from sitemap/menu/cards.

**Phase 6 — Legal, SEO, extras.** Migrate legal to MDX (keep the content, drop the 527 lines of JSX);
sitemap from `source`; per-project metadata + OG image (reuse `opengraph-image.tsx` with tile colour);
JSON-LD `Person` on home (already there) + `CreativeWork`/`SoftwareApplication` on projects;
optional `/llms.txt` and raw-MDX endpoints. Keep Vercel Analytics/Speed Insights and existing
redirects (`/github`, `/linkd`, `/linkedin`, `/cv`).

**Phase 7 — QA & cutover.** Playwright screenshots vs. the canvas (1280/768/390, light+dark, 2–3
palettes), axe a11y pass, Lighthouse ≥ 95 on all four, reduced-motion pass, Node 20/22/24 CI matrix,
Vercel preview review, then merge. Remove the "New website coming soon" state.

Phases 0–1 are independent of the design and can land first; 2–3 unblock 4–5 (which can then run in parallel).

## 6. Risks / things to verify early

1. **Version compatibility (confirmed issue)** — fumadocs 16.x needs react/react-dom ^19.2.0; the repo pins 19.0.0. Bump to 19.2.x (also covers the RSC CVE fix) and pin all `fumadocs-*` packages together.
2. **Turbopack + fumadocs-mdx** — confirm the Next plugin works with `turbopack: {}` in dev and build; fall back to the loader config if not.
3. **Style collision** — fumadocs-ui CSS presets are opinionated; import the minimal preset only, or skip `fumadocs-ui` entirely for anything the design restyles heavily.
4. **Canvas ≠ production** — the artboards are a demo runtime (`DCLogic`); all interaction (scramble, peek, palette, ⌘K) has to be re-implemented in React. Budget for it; it's the bulk of Phase 3–4.
5. **Font licensing/weights** — Geist is OFL via `next/font`; keep the number of weights low for performance.
6. **Husky `prepare: husky install`** is deprecated in v9 (`husky`); fix in Phase 0.

## 7. Open questions (defaults in bold)

- Placeholders in the design (`[Your story…]`, `[A line about life outside work]`, two "What I learned"
  paragraphs, work entries `[YYYY]`, `[Earlier role]`) need **your** words; I will ship them as `draft`/hidden rather than invent copy. OK?
- Old CHECK24/Hypoport/Heyer history: **keep a short Work timeline + LinkedIn link** (as designed) vs. migrating the full role detail.
- Vibe Kit and Shards articles: **hide until written** vs. publish stubs.
- Palette default: **mono**, persisted per visitor.
- `llms.txt`: **include** (cheap with Fumadocs, on-theme).
- Keep a `/projects` index route: **no**, redirect to `/#projects`.

## 8. Verification findings (subagent research, 2026-12-04)

**Fumadocs (from npm metadata + fumadocs.dev docs; items marked *verify* were not confirmed):**
- Latest: `fumadocs-core` / `fumadocs-ui` 16.19.11 (ui pins core exactly), `fumadocs-mdx` 15.6.6.
  Peers: next 16.x (OK with 16.0.10), **react ^19.2.0 (repo has 19.0.0 → bump)**, zod 4 optional (use zod 4 for schemas).
- Two setups: **Macro API** (`fumadocs-mdx/macro`, no generated `.source`, `defineCollections` in `lib/source.ts`
  assigned to top-level consts with static `dir`) or **Config API** (`source.config.ts` → `.source/`, tsconfig alias `collections/*`).
  Plan default: **Config API** — explicit, supports global rehype/remark plugins and `postprocess.includeProcessedMarkdown`
  needed for llms. Fall back to macro if Turbopack gives trouble. Either way `next.config.mjs` = `createMDX()(config)`, keeping `turbopack: {}` and redirects.
- Turbopack: supported since fumadocs-mdx v10, but no explicit dev+build statement found → **Phase 1 spike must run `next dev` and `next build`.**
- Custom (non-docs) collection: `defineCollections({ type: 'doc', dir, schema })` + `loader({ baseUrl: '/projects', source: x.toFumadocsSource() })`;
  extend `pageSchema` from `fumadocs-core/source/schema` to keep title/description. TOC: `page.data.toc` (sync) or `await page.data.load()` (async). *verify field names.*
- UI CSS: `@import 'fumadocs-ui/css/neutral.css'` + `preset.css` are required for fumadocs-ui components; override `--color-fd-*`
  (background, foreground, muted, card, border, primary, secondary, accent, ring…) with the design tokens. Import paths for `RootProvider`,
  `Callout`, `CodeBlock` *verify against installed exports*. Because preset.css is broad, **Phase 2 includes a style-collision check; if too intrusive, build Callout/CodeBlock ourselves and use only core + mdx.**
- llms.txt: `@fumadocs/cli feature llms` assumes `defineDocs`; for a custom collection write the routes by hand. Drafts must be filtered out;
  `proxy.ts` (Next 16 middleware rename) only needed for Accept-header negotiation. Make this **optional / last**.
- Postinstall `fumadocs-mdx` convention *verify*; `.source/` goes in `.gitignore`.

**Repo audit → Phase 0 exact scope:**
- Delete (unreachable): `components/pages/experience-accordion.tsx`, `components/ui/{accordion,carousel,label,menubar,navigation-menu,pagination,popover,select,skeleton,slider,tooltip}.tsx`; delete `data/about.ts` (all dead, stale CHECK24/Berlin).
- Remove deps: `@radix-ui/react-{accordion,label,menubar,navigation-menu,popover,select,slider,tooltip}`, `embla-carousel`, `embla-carousel-react`, `embla-carousel-autoplay`, `date-fns`.
  Keep for now: radix slot/dropdown/separator/tabs, cva, clsx, tailwind-merge, next-themes, react-icons, lucide-react, title-case, `tailwindcss-animate` (`@plugin` in globals.css). Many of these go away in Phase 2–4 when shadcn pieces are replaced; re-audit then.
- Trim `data/site.ts`: drop `navItems`, `focusProjects`, `links.cv`, unused `siteMetadata` fields (`name`, `headerTitle`, `language`, `theme`, `siteLogo`), unused types.
- Stale content to fix: `layout.tsx` keywords (Berlin, CHECK24), `app/sitemap.ts` lists non-existent `/about`, OG/Twitter image badge says "Currently at CHECK24 Flug"; `opengraph-image.tsx` and `twitter-image.tsx` are identical duplicates and `layout.tsx` also points at a static `socialBanner` (pick one mechanism: generated per-page OG).
- Repo clutter: `.env` is tracked and holds unused `NEXT_PUBLIC_SANITY_*` names (remove), tracked `.idea/`, `.fleet/`, redundant `jsconfig.json`, `/.contentlayer/` in `.gitignore`/eslint ignores (replace by `.source`), `components.json` (shadcn; remove or keep minimal).
- Prettier does not ignore `.md/.mdx`, so `format:check` will cover `content/` and `PLAN.md`; decide on MDX formatting rules (or add `content/` to `.prettierignore`).

**Legal migration notes (`app/legal/page.tsx`):** bilingual (German legally binding, English machine translation), English default tab.
Single contact block repeated 3× per language (→ one MDX component/constant), ~9 sections, activeMind AG footer credit must be kept.
`robots: index true, follow false` and canonical must carry over. Keep the tabs (or two anchored sections). **Content issue:** the Google Web Fonts section
describes loading fonts from Google, but `next/font` self-hosts them — after switching to Geist via `next/font`, the section is inaccurate and should be revised/removed (legal text: flag for your review, I won't rewrite it unasked).
Also contains a personal address and phone number — it is already public today; keep as is, your call whether to keep it.

## 9. Design spec for implementation (subagent extraction of `Final.dc.html`)

**Tokens.** Theme vars `--bg --card --fg --muted --line --soft --dot --accent --accent-fg --grid`.
Light: `#FAFAF9 #FFFFFF #171717 #5E5E5E #E2E2DF #EFEFEC #D6D6D2`; dark: `#0C0C0C #141414 #EDEDED #A0A0A0 #272727 #191919 #303030`.
Mono accent = card colour. Palettes (accent light/dark, grid light/dark): paper `#FFD84D`/`#FFD84D` (grid `#D99A00`/`#FFD84D`),
mint `#7BE0A6`/`#5FD39A` (`#1FA971`/`#5FD39A`), blueprint `#8FB8FF`/`#6EA0FF` (`#2F6BFF`/`#6EA0FF`),
blush `#FF9E8A`/`#FF8C75` (`#F0624A`/`#FF8C75`), lilac `#C4A6FF`/`#B190FF` (`#8B5CF6`/`#B190FF`); accent-fg `#171717` light, `#0C0C0C` dark.
Borders 2px `--fg`; hard offset shadows (nav 3px, card 5px→7px hover, peek/palette 6px, picker 4px, buttons 3px→4px, pressed = translate + no shadow).
Radii 12 (nav/cards/panels), 6 (controls/tags), 10 (mobile nav). Single layout breakpoint **620px**. Z-index: nav 30, picker 34/35, backdrop 40, peek 44/45, palette 50.
Home column `max-width: 640px`, section gap 72px; project page column 1040px. Fonts: Geist 400–900, Geist Mono 400–700 (global);
Space Grotesk 700 + JetBrains Mono (Vibe tile only). Type scale: h1 56/1.05 w600 −0.04em; hero p 19/1.6; about 17/1.75; section label = mono 13px with accent pill + hairline rule.

**Interactions to implement (all disabled/static under `prefers-reduced-motion`):**
- Load-in `rise` .8s (delays nav .05 / h1 .15 / p .35 / status .5s); section reveal via scroll-driven `view()` timeline **with IntersectionObserver fallback**; nav progress bar via `scroll(root)` (CSS-only, hidden when unsupported).
- Nav: sticky top 16px; sliding hover highlight (left/width .22s); mobile = fixed bottom dock with "Menu" instead of "⌘K". Links: About/Projects/Work/Contact (Now only in palette).
- Name scramble: 38ms ticks ×40, char i resolves at tick ≥ 8+2i, replay on hover, `aria-label` on h1.
- Role line typewriter: words `builds / writes it down / ships / opens the editor`, 70ms tick, hold 30 ticks initial and 34 after typing, min-height 22px, blinking caret.
- Hero background (default **grid**): 32px grid, ~5% blinking cells (1700 cells), cursor-snapped cell outline, 6 travelling packets, scan sweep; variants spot/glyphs/stars/contours/pixels are alternates (**ship grid only**, drop the rest unless wanted).
  Random cell data must be seeded/generated client-side after mount to avoid hydration mismatch.
- Project cards: hover lift; hover ≥650ms (fine pointer only) with a 3px fill bar → **peek dialog** (backdrop, Esc via document listener, X, mouse-leave closes; add keyboard access since the design has none).
- Marquee (38s linear, pauses on hover, edge mask); copy-email (clipboard, "Copied" for 1600ms).
- Command palette: add the **global ⌘K / Ctrl+K listener** (missing in the design), arrows/enter/esc, substring match on label+group+hint, groups Go to / Projects / Elsewhere / Palette / Actions; focus input only on fine pointer; mobile bottom sheet.
- Palette picker popover (3 cols, stays open after pick). **Persist theme + palette** (localStorage via next-themes + small palette provider, no flash) — the design doesn't.

**Tiles** use `container-type: inline-size` + `cqw` units so they scale with width. indexed: 13 hard-stop blue gradient bands + grain overlay, bracket label, "Skip the 40 files. Hand it one.";
Vibe Kit: `#0A0A0C` 16px grid, lime `#D4FF00` side panel, Space Grotesk wordmark; Shards: `#0F0E0D`, outlined shard SVG with `#E8622C` accent. Exact CSS/SVG is in the canvas file and is copied verbatim during Phase 4.

**Assets:** the canvas has exactly one uploaded asset, the indexed tile's grain texture (160px pixelated tile). It is exported and committed at `public/img/tiles/grain.png` (sha256 `720b841d…`); use it as `background-image: url(/img/tiles/grain.png)`. Everything else in the design (tiles, logos, icons) is CSS/inline SVG.

**Copy inconsistencies to fix when porting:** the marquee's duplicated half says "Shards" where the first half says "brain"; `/legal` link points to `#` in the design; project cards for Vibe Kit/Shards link to `#` until pages exist; Work row dates `[YYYY]` are placeholders.

**Not needed:** `.bg-grid`, `.gfx`, `.arrow` rules and `support.js` are unused leftovers in the design.
