import { uiEn, type UI } from '@/content/ui.en';
import { uiDe } from '@/content/ui.de';
import { home as homeEn, site, type Home } from '@/content/home';
import { homeDe } from '@/content/home.de';

export const LOCALES = ['en', 'de'] as const;
export type Locale = (typeof LOCALES)[number];
const DEFAULT_LOCALE: Locale = 'en';

export const getUI = (lang: Locale): UI => (lang === 'de' ? uiDe : uiEn);
export const getHome = (lang: Locale): Home => (lang === 'de' ? homeDe : homeEn);

/** "/projects/x" → "/de/projects/x" for German; English stays unprefixed. */
export function localHref(lang: Locale, path: string): string {
  if (lang === DEFAULT_LOCALE) return path;
  if (path === '/') return '/de';
  return `/de${path}`;
}

/** The language of a public path. */
export const localeOf = (pathname: string): Locale =>
  /^\/de(?=\/|$)/.test(pathname) ? 'de' : DEFAULT_LOCALE;

/** Remove a leading "/en" or "/de" segment. */
export function stripLocale(pathname: string): string {
  const stripped = pathname.replace(/^\/(?:en|de)(?=\/|$)/, '');
  return stripped === '' ? '/' : stripped;
}

/** Canonical and hreflang links of a page that exists in every language. */
export const languageLinks = (lang: Locale, path: string) => {
  const url = (l: Locale) => `${site.url}${localHref(l, path)}`.replace(/\/$/, '');
  return [
    { rel: 'canonical', href: url(lang) },
    ...LOCALES.map((l) => ({ rel: 'alternate', hrefLang: l, href: url(l) })),
    { rel: 'alternate', hrefLang: 'x-default', href: url(DEFAULT_LOCALE) }
  ];
};

export const metaText: Record<Locale, { title: string; description: string; ogLocale: string }> = {
  en: { title: site.title, description: site.description, ogLocale: 'en_US' },
  de: {
    title: site.title,
    description:
      'Persönliche Website von Lennard Zündorf, Fullstack Product Manager in Schweden. Tagsüber bei DIB Travel, nachts und am Wochenende baut er Agenten-Tools, Infrastruktur und kleine Helfer.',
    ogLocale: 'de_DE'
  }
};
