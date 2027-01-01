---
type: decision
updated: 2027-01-01
---

# TanStack Start on two hosts

**Decision:** zuendorf.me runs on TanStack Start with Base UI components. Vite+ runs the workspace and builds the site.
The same source builds for Vercel (through Nitro) and for Cloudflare Workers (through Cloudflare's Vite plugin), and both
deploy side by side. Lennard, 2026-12-31 and 2027-01-01.
**Why:** one toolchain from install to bundle, no tie to one host, and one maintained set of accessible primitives
instead of Radix, vaul and cmdk.
**Instead of:** Next.js on a Vite+ toolchain (the decision until 2026-12-31); one host only.
**Consequences:** code must not read files or the environment at run time. The domain stays on Vercel; the Worker is a copy
at its own address until that changes.
**Risk:** Nitro 3 is in beta, and Cloudflare's `cf` tooling reached 1.0 only in December 2026. CI runs the browser tests on both builds.
