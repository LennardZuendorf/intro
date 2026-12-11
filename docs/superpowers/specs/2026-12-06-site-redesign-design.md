# site-redesign — design

Source of truth: "zuendorf.me — Design brief (E)" (Claude Doc ALrBWjus1UdYph1gXfK97W) and canvas
`Final.dc.html` / `FinalProject.dc.html` (artifact 247cc756…). This doc only records how the repo gets there from PR #22 (`17aa19d`).

## Gap (PR #22 vs brief)

PR #22 ships a different skin: blue page tint, Lato/League Spartan/Roboto Mono, full-width header, accordion CV,
4-card 2-col grid, 1024px column, system theme, no palettes, no ⌘K, no project pages, no peek.

## Keep from PR #22

Next 16.5 / React 19.3 / Tailwind 4.3 / tw-animate-css, dead-code and image purge, `/legal`, 404, canvas grid idea
(`pixel-grid.tsx`, rewritten), Vercel analytics, lint/format/husky.
TypeScript stays 5.9 (eslint-config-next peers `<6.1`); revisit when it lifts.

## Decisions

1. **Tokens** live once in `app/globals.css`: neutral base (bg/card/fg/muted/line/soft/dot, light+dark) mapped to shadcn vars
   (`--background, --card, --foreground, --border, --muted-foreground, --input, --muted`). Palettes are classes
   `.p-paper|mint|blueprint|blush|lilac` overriding only `--accent, --accent-fg, --grid`. Mono = default.
2. **Shape tokens**: radius 10 / 6 / 12, shadows 3/4/6px hard, border 2px fg, separators 1px `--line`.
3. **Fonts**: Geist + Geist Mono via `next/font/google` (self-hosted by Next). Drop Lato/Spartan/Roboto Mono + `public/fonts`.
4. **Components**: RetroUI/Neobrutalism primitives (button, card, badge, dialog, popover, command/drawer) restyled with the tokens.
   The RetroUI registry is not reachable from the cloud sandbox (proxy 403 on retroui.dev). Either the user allow-lists
   `retroui.dev` (+ `ui.shadcn.com`) or we hand-write the primitives to the same API. Plan assumes hand-written fallback.
5. **Theme**: next-themes class strategy, `defaultTheme='light'`, `enableSystem={false}`. Palette in localStorage, class set on
   `<html>` by an inline pre-paint script (no flash).
6. **Content**: `content/home.ts` (about, beliefs, now, work rows, ticker, typing phrases, contact) and
   `content/projects/<slug>.mdx` with zod front-matter (name, summary≤70, tagline, highlights×3, stack, since, site, repo,
   cover 4:3, hero 16:9, order, published). Home reads the MDX; `@next/mdx` renders the page body.
   A build step (`scripts/check-content.ts`, run in `pnpm build`/CI) fails on any `[…]` placeholder in a published project.
7. **Pages**: `/` (single 640px column, hero grid full-width), `/projects/[slug]` (header 780, media 1040, article 680 + sticky aside,
   "On this page" ≥1140px), `/legal`, 404. Projects: indexed (published), Vibe Kit, Shards; `brain` → ticker; Shiplog removed.
8. **Navbar**: floating sticky, 16px from top; sliding highlight; ⌘K button; GitHub, LinkedIn; palette swatch; theme toggle;
   2px scroll-progress edge. <620px: fixed bottom bar, links hidden, 72px page bottom padding.
9. **Command menu**: cmdk `CommandDialog` desktop, vaul `Drawer` bottom sheet on phones; groups Go to · Projects · Palette · Elsewhere · Actions.
10. **Quick peek**: custom hook, 650ms rest on a card, `(hover:hover) and (pointer:fine)` only; bar fills over 650ms; dialog 560px;
    closes on leave/backdrop/Esc/close. Keyboard decision (open item) default: Enter goes straight to the page.
11. **Hero**: name decode (real `<h1>` text, aria-label, visual only), typing role line, status dot, grid: 32px lines, stronger every 4th,
    random lit cells (~1 in 5 full colour), 3+3 pulses, cursor cell, scan band; pauses off-screen; reduced-motion = static lit cells.
    Implemented as DOM cells + CSS (as in the canvas) or canvas; choose canvas if cell count hurts, keep the same visuals.
12. **Motion**: rise/stagger load-in, scroll-linked reveals + line draw (`animation-timeline`, no-op fallback), ticker, 150ms
    lift/press, 350ms theme cross-fade; everything off under `prefers-reduced-motion`.
13. **A11y**: icon buttons labelled, dialogs trap/return focus, decorative nodes `aria-hidden`, 4.5:1 text, ≥32px/44px targets.
14. **OG/Twitter images**: Mono palette, Geist.
15. **Cleanup**: delete `components/pages/`, `components/custom/`, `data/`, `vercel.json` (if nothing needs it), old fonts; prune deps.
    Update `README`; the brief mentions `.spec` on `spec/redesign-2026` — port to `docs/spec` via vibe after merge.

## Open items needing the user (from brief)

Palettes that ship (suggest Mono + Paper + Mint + Blueprint), keyboard peek, `/cv` target (LinkedIn vs PDF), launch with only indexed live,
and content: About personal line, CHECK24 end/title, Vibe Kit stack and copy, indexed start year/story/third decision/learnings,
images (4:3 cover + 16:9 hero per project), typing phrases. Implementation uses clearly marked `[…]` placeholders, unpublished until filled.
