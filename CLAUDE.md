<!-- vibe:active-rules:start -->
<!-- Generated from the spec lessons.md by regen-active-rules.sh. Do not edit by hand;
     edit lessons.md and re-run during compound. Top 5, pinned first. -->

### Active Rules

- **Worker modules load with the clock at 1970** — Read the time inside a request (a server function), pass it to the page as data, and run the browser tests on the Worker build too.
- **Draft articles end up in public scripts** — `plugins/hide-drafts.ts` empties them in the browser build. After changing how articles load, search the built assets for a draft's text.
- **Container query units resolve against an ancestor** — Make the tile the container and put its padding and layout on an inner box.
- **Content gate misses home placeholders** — Before launch, check home content by hand or extend the gate to `content/home*.ts`.

<!-- vibe:active-rules:end -->
