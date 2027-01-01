import * as React from 'react';
import { useLocation } from '@tanstack/react-router';
import { localHref, stripLocale, type Locale } from '@/lib/i18n';
import type { UI } from '@/content/ui.en';

type Ctx = {
  lang: Locale;
  ui: UI;
  /** Link to a path in the current language. */
  href: (path: string) => string;
  /** The current page in the other language. */
  otherHref: (lang: Locale) => string;
};

const LocaleContext = React.createContext<Ctx | null>(null);

export function LocaleProvider({
  lang,
  ui,
  children
}: {
  lang: Locale;
  ui: UI;
  children: React.ReactNode;
}) {
  const pathname = useLocation({ select: (l) => l.pathname });
  const value = React.useMemo<Ctx>(
    () => ({
      lang,
      ui,
      href: (path) => localHref(lang, path),
      otherHref: (to) => localHref(to, stripLocale(pathname))
    }),
    [lang, ui, pathname]
  );
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): Ctx {
  const ctx = React.useContext(LocaleContext);
  if (!ctx) throw new Error('useLocale must be used inside LocaleProvider');
  return ctx;
}
