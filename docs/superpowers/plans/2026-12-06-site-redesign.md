# site-redesign — plan

**Spec:** `docs/superpowers/specs/2026-12-06-site-redesign-design.md`
Base: PR #22 head `17aa19d`. Each task ends with `pnpm lint && pnpm run format:check && tsc --noEmit` clean; "check" is the extra gate.

1. **Tokens + fonts.** Rewrite `app/globals.css` (neutral base, palettes, shape/shadow tokens, motion keyframes); Geist/Geist Mono in `app/fonts.ts`; remove old fonts.
   Check: light/dark render neutral `#FAFAF9/#0C0C0C`; `.p-mint` changes only accent/grid; no hard-coded colours outside tokens (grep).
2. **Theme + palette plumbing.** next-themes light default/no system; pre-paint palette script; `usePalette` hook; palette list in `content`.
   Check: reload keeps theme+palette, no flash (Playwright first-paint class assert).
3. **Primitives.** Button, Card, Badge, Dialog, Popover, Command, Drawer, Separator in Neobrutalism style on tokens (press/hover/rest states). Registry blocked → hand-write, or re-run `shadcn add @retroui/*` if the host is allowed.
   Check: story page `/_dev/ui` (removed before merge) or unit render; hover/press shadow math matches 3/4/6px.
4. **Content layer.** `content/home.ts`, `content/projects/*.mdx`, zod schema + loader, `@next/mdx` config, `scripts/check-content.ts` wired into build.
   Check: build fails with a `[…]` in a published project; passes when unpublished.
5. **Navbar + progress + bottom bar.** Floating bar, sliding highlight, ⌘K/Menu button, socials, palette popover, theme toggle.
   Check: Playwright at 1280 and 414: bar position, links hidden <620, 72px bottom padding, progress edge fills.
6. **Command menu.** CommandDialog + phone Drawer; groups incl. page-section "Go to"; ⌘K/Ctrl-K global; focus return.
   Check: key nav ↑↓ Enter Esc test; focus returns to trigger.
7. **Hero.** Name decode, typing line, status dot, grid (lines, cells, pulses, cursor, scan, off-screen pause, reduced motion), live status line.
   Check: reduced-motion emulation renders static; h1 text equals name; CPU idle off-screen (rAF stopped).
8. **Home sections.** About + 3 beliefs, Now, Projects (3 cards 4:3, "Read more →", dots drift, arrow slide, bar), "Also on my mind" ticker, Work rows (+LinkedIn), Contact (copy → "Copied" 1.6s), Footer; 640px column; section badges + line draw; scroll reveal.
   Check: screenshots 1280/414 vs `Final.dc.html`; copy button state test.
9. **Quick peek.** Hook + dialog per spec; desktop pointer only.
   Check: test 650ms open, cancel on early leave, close on leave/Esc/backdrop; no peek under touch emulation.
10. **Project pages.** `/projects/[slug]` template (header, media tile, article + sticky aside, On this page, Back/Next), static params, metadata, sitemap entries; indexed published, Vibe Kit and Shards drafted with `[…]`, unpublished.
    Check: `pnpm build` generates only published routes; screenshot vs `FinalProject.dc.html` at 1280/414.
11. **A11y + motion audit.** Labels, dialogs, aria-hidden decor, contrast ≥4.5:1 in both modes and all palettes, reduced-motion kills all loops.
    Check: axe on `/`, `/projects/indexed`, `/legal`; contrast script over token pairs.
12. **OG/Twitter + metadata + cleanup.** Mono-palette Geist OG, delete `components/pages`, `components/custom`, `data`, `vercel.json`, unused deps; README.
    Check: `pnpm build`, `next start` smoke (/, /projects/indexed, /legal, 404); dependency diff reviewed.
13. **Docs.** Port design brief decisions into `docs/spec` (vibe `spec`), note open items.
    Check: `vibe-spec validate` passes.

Order: 1→2→3→4 foundation; 5,6,7 parallelisable after 3; 8 needs 4+7; 9 needs 8; 10 needs 4+3; 11–13 last.
