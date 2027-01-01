# Lessons

Rules learned from failures. Add one entry per lesson.

<!-- Format, one block per lesson: `### Title`, then `**Pattern:** what happened`, `**Rule:** what to do`, `**Tags:** one, two`, `**Date:** YYYY-MM-DD`. Add `**Pinned-by:** reason` to pin one. -->

### Container query units resolve against an ancestor

**Pattern:** `cqw` padding on the tile resolved against an outer container, not the tile: an element with `container-type` cannot query itself.

**Rule:** Make the tile the container and put its padding and layout on an inner box.

**Tags:** css, container-queries, layout

**Date:** 2026-12-10

### Content gate misses home placeholders

**Pattern:** `scripts/check-content.mjs` scans only `content/projects/*.mdx`; `[…]` placeholders in `content/home*.ts` would ship. Open item.

**Rule:** Before launch, check home content by hand or extend the gate to `content/home*.ts`.

**Tags:** content, build, gate

**Date:** 2026-12-10

### Worker modules load with the clock at 1970

**Pattern:** The footer read `new Date()` at module scope. Cloudflare Workers hold the clock at zero while modules load, so the server sent © 1970, the browser rendered the real year, and React threw the server's page away. The Node build looked fine.

**Rule:** Read the time inside a request (a server function), pass it to the page as data, and run the browser tests on the Worker build too.

**Tags:** cloudflare, workers, hydration, ssr

**Date:** 2027-01-01

### Draft articles end up in public scripts

**Pattern:** MDX bodies load through `import.meta.glob` in the project page, so the text of unpublished articles would sit in a public script that no page links to.

**Rule:** `plugins/hide-drafts.ts` empties them in the browser build. After changing how articles load, search the built assets for a draft's text.

**Tags:** content, mdx, build, privacy

**Date:** 2027-01-01
