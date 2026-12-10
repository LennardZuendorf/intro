<!-- vibe:active-rules:start -->
<!-- Generated from the spec lessons.md by regen-active-rules.sh. Do not edit by hand;
     edit lessons.md and re-run during compound. Top 5, pinned first. -->

### Active Rules

- 📌 **usePathname returns the rewritten internal path** — Locale helpers strip both locales (`^/(?:en|de)(?=/|$)`). Cover language switching with an e2e test that clicks the link.
- **Container query units resolve against an ancestor** — Make the tile the container and put its padding and layout on an inner box.
- **Content gate misses home placeholders** — Before launch, check home content by hand or extend the gate to `content/home*.ts`.
- **E2E preview build overwrites .next** — Run `pnpm build` again before any local production check after e2e.
- **Layout dynamicParams=false blocks child pages** — Set `dynamicParams` on the segment that owns the params, not on a shared layout.

<!-- vibe:active-rules:end -->
