---
type: tech
updated: 2026-12-23
applies:
  - proxy.ts
  - lib/i18n.ts
  - components/locale-provider.tsx
  - app/[lang]/**
  - app/sitemap.ts
---

# i18n routing

English at `/`, German at `/de`; every page exists in both.

- Pages live under `app/[lang]`; the layout's `generateStaticParams` yields `en` and `de`.
- `proxy.ts`: `/de…` passes through; `/en…` is 308-redirected to the unprefixed path; everything else
  is rewritten to `/en…` internally. The matcher skips `_next`, `api`, metadata routes and files with an extension.
- `lib/i18n.ts`: `LOCALES`, `isLocale`, `getUI`, `getHome`, `localHref(lang, path)` (public URL),
  `stripLocale(pathname)` (internal → locale-free), `metaText` per locale.
- `LocaleProvider` gives client components `href` and `otherHref` (same page, other language).
- Unknown paths hit `app/[lang]/[...rest]/page.tsx` and render the localized 404.
- Every page builds canonical and hreflang from `site.url` + `localHref`; the sitemap lists both locales.

## Invariants

- No hard-coded `/de` or `/en` in links: always `localHref` / `href`.
- Locale helpers strip both locales; language switching has an e2e that clicks the link
  (lessons: usePathname returns the rewritten internal path).
- Localized pages use `generateMetadata` (lessons: static metadata on a localized page).
- `proxy.ts` never looks at the host: Vercel redirects ignitr.dev to zuendorf.me before it reaches the app.

Tests: `tests/i18n.test.ts`, `tests/proxy.test.ts`, e2e language and 404 cases in `e2e/smoke.spec.ts`.

In the target: stays in `apps/intro`. `apps/ignitr` is English only and its `proxy.ts` handles subdomain redirects instead.
