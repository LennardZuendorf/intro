---
type: question
updated: 2026-12-19
---

# Open items (owner decides)

Decisions only the owner can make. Each blocks or shapes a milestone in [the plan](../plan.md).

| #   | Question                                                                  | Options                                                                            | Blocks           |
| --- | ------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------- |
| 1   | Do indexed and Shiplog get an ignitr.dev page?                            | product page · tool page · zuendorf.me story only                                  | M4 index content |
| 2   | Where does `ship.ignitr.dev` run today?                                   | its own host (keep an explicit DNS record) · move into the ignitr app              | M4 domains       |
| 3   | Night accent colour                                                       | acid `#c6ff3d` · amber `#ffb02e` · other ([night mode](../concepts/night-mode.md)) | M3 tokens        |
| 4   | Does ignitr.dev get its own wordmark?                                     | wordmark · plain mono text "ignitr"                                                | M4 header        |
| 5   | Parent of proxy                                                           | shards · vibe · none                                                               | M6 tool page     |
| 6   | Parent of python-bench-action                                             | none · vibe                                                                        | M6 tool page     |
| 7   | Keep zuendorf.me's light/dark toggle once the work ↔ night switch exists? | keep both · drop light/dark                                                        | M7 navbar        |
| 8   | Which projects publish on zuendorf.me, and when?                          | per project                                                                        | launch content   |
| 9   | Launch status of each tool (preview or live)                              | per tool                                                                           | M6               |
| 10  | Copy for the vibe and shards landing pages                                | owner writes · draft for review                                                    | M5               |

## Context

- 1, 5, 6, 9: [project catalogue](../concepts/project-catalogue.md), [tool page](../concepts/ignitr-tool-page.md).
- 2: [subdomain redirect](../flows/subdomain-redirect.md).
- 7: [palettes stay on zuendorf.me](../decisions/palettes-stay-on-zuendorf.md), [switch](../flows/work-night-switch.md).

When an item is decided, record it as a decision note (or in the relevant concept) and remove the row.
