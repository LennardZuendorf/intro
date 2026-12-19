# Lessons

Rules learned from failures. Add one entry per lesson.

<!-- Format, one block per lesson: `### Title`, then `**Pattern:** what happened`, `**Rule:** what to do`, `**Tags:** one, two`, `**Date:** YYYY-MM-DD`. Add `**Pinned-by:** reason` to pin one. -->

### Container query units resolve against an ancestor

**Pattern:** `cqw` padding on the tile resolved against an outer container, not the tile: an element with `container-type` cannot query itself.

**Rule:** Make the tile the container and put its padding and layout on an inner box.

**Tags:** css, container-queries, layout

**Date:** 2026-12-10

### usePathname returns the rewritten internal path

**Pattern:** With `proxy.ts` rewriting English URLs to an internal `/en` segment, `usePathname()` returned `/en/...`. The locale helper stripped only `/de`, so the language link went to `/de/en` and 404'd in preview.

**Rule:** Locale helpers strip both locales (`^/(?:en|de)(?=/|$)`). Cover language switching with an e2e test that clicks the link.

**Tags:** i18n, nextjs, routing, proxy, e2e

**Date:** 2026-12-10

**Pinned-by:** shipped to preview as a broken language link (/de/en 404)

### Layout dynamicParams=false blocks child pages

**Pattern:** `dynamicParams = false` on the `[lang]` layout also applied to child segments, so unpublished project pages 404'd in preview where they should render on demand.

**Rule:** Set `dynamicParams` on the segment that owns the params, not on a shared layout.

**Tags:** nextjs, routing, static-params

**Date:** 2026-12-10

### Static metadata on a localized page

**Pattern:** A static `metadata` export on `app/[lang]/legal` gave both locales the same title and canonical.

**Rule:** Localized pages use `generateMetadata` and build title, description and canonical per locale.

**Tags:** nextjs, i18n, metadata, seo

**Date:** 2026-12-10

### E2E preview build overwrites .next

**Pattern:** Playwright builds the app in preview mode into `.next`, so a later `next start` served the preview build.

**Rule:** Run `pnpm build` again before any local production check after e2e.

**Tags:** testing, e2e, nextjs, build

**Date:** 2026-12-10

### Content gate misses home placeholders

**Pattern:** `scripts/check-content.mjs` scans only `content/projects/*.mdx`; `[…]` placeholders in `content/home*.ts` would ship. Open item.

**Rule:** Before launch, check home content by hand or extend the gate to `content/home*.ts`.

**Tags:** content, build, gate

**Date:** 2026-12-10
