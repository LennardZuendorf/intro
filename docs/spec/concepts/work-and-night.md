---
type: concept
updated: 2026-12-18
---

# Work and night

One neobrutalist design system with two modes. Shared: 2px borders, hard offset shadows,
visible grid, chunky type, honest controls. The modes differ in surface, type and density,
so a visitor can tell at a glance which site they are on.

|         | Work (zuendorf.me)                    | Night (ignitr.dev)                    |
| ------- | ------------------------------------- | ------------------------------------- |
| Feel    | paper, print, calm                    | terminal, dense, technical            |
| Surface | warm off-white paper, ink-black lines | near-black, hairline grid             |
| Type    | Geist for text, Geist Mono for labels | Geist Mono first, Geist for long text |
| Shape   | radius 10/6/12, shadows 3/4/6px       | radius 0, shadows 2/4px               |
| Accent  | palette accent (picker stays)         | one fixed signal colour               |
| Motion  | rise and reveal                       | type-on, cursor blink, instant state  |
| Extras  | palette picker, light/dark            | none, dark only                       |

## Rules

- Tokens and components live once in the shared UI package. A mode is a token set
  (`.mode-work`, `.mode-night`); components never branch on the mode.
- Palettes only exist in Work mode: [palettes stay on zuendorf.me](../decisions/palettes-stay-on-zuendorf.md).
- The work ↔ night switch is a link to the other domain, not a theme toggle. It keeps the
  current path when the other site has the same page (a project story ↔ its product page),
  otherwise it goes to the other home page.
- Contrast ≥4.5:1 for text in both modes and every palette; motion off under `prefers-reduced-motion`.

## Open

- Night accent colour and whether ignitr.dev gets its own wordmark.
- Whether the light/dark toggle on zuendorf.me stays once the switch exists (two toggles
  side by side can read as one).
