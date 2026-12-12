import { uiEn, type UI } from '@/content/ui.en';
import { uiDe } from '@/content/ui.de';
import { home as homeEn, type Home } from '@/content/home';
import { homeDe } from '@/content/home.de';

export const LOCALES = ['en', 'de'] as const;
export type Locale = (typeof LOCALES)[number];
const DEFAULT_LOCALE: Locale = 'en';

export const isLocale = (v: string): v is Locale => (LOCALES as readonly string[]).includes(v);

export const getUI = (lang: Locale): UI => (lang === 'de' ? uiDe : uiEn);
export const getHome = (lang: Locale): Home => (lang === 'de' ? homeDe : homeEn);

/** "/projects/x" → "/de/projects/x" for German; English stays unprefixed. */
export function localHref(lang: Locale, path: string): string {
  if (lang === DEFAULT_LOCALE) return path;
  if (path === '/') return '/de';
  return `/de${path}`;
}

/** Remove a leading "/en" or "/de" segment (usePathname sees the internal "/en" rewrite). */
export function stripLocale(pathname: string): string {
  const stripped = pathname.replace(/^\/(?:en|de)(?=\/|$)/, '');
  return stripped === '' ? '/' : stripped;
}

export const metaText: Record<Locale, { title: string; description: string; ogLocale: string }> = {
  en: {
    title: 'Lennard Zündorf — Fullstack Product Manager',
    description:
      'Personal site of Lennard Zündorf, a Fullstack Product Manager in Uppsala. Day job at DIB Travel, developer tools on the side.',
    ogLocale: 'en_US'
  },
  de: {
    title: 'Lennard Zündorf — Fullstack Product Manager',
    description:
      'Persönliche Website von Lennard Zündorf, Fullstack Product Manager in Uppsala. Hauptberuflich bei DIB Travel, nebenbei Developer-Tools.',
    ogLocale: 'de_DE'
  }
};
