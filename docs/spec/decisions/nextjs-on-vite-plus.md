---
type: decision
updated: 2026-12-18
---

# Next.js on a Vite+ toolchain

**Decision:** both apps stay on Next.js (App Router). Vite+ runs the workspace around them:
install, cached tasks (`vp run`), format, lint and type check (`vp check`), tests (`vp test`)
and pre-commit (`vp staged`). Next.js keeps its own dev server and bundler.
**Why:** the current site works and is tested on Next.js; switching framework is cost without a
reader-facing gain. Vite+ still replaces five tools (ESLint, Prettier, husky, lint-staged, a task
runner) with one config.
**Instead of:** Astro, TanStack Start or React Router on Vite (full framework move); Turborepo.
**Risk:** Vite+ is young (alpha tag dropped May 2026). A spike confirms the Next.js integration,
Oxlint coverage of today's Next.js lint rules and the Vercel build before the move.
