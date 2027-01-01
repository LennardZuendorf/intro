import * as React from 'react';
import { HeadContent, Outlet, Scripts, createRootRoute, useLocation } from '@tanstack/react-router';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import geist from '@fontsource-variable/geist/files/geist-latin-wght-normal.woff2?url';
import geistMono from '@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2?url';
import { ThemeProvider } from '@zuendorf/ui/components/theme-provider';
import { paletteBootScript } from '@zuendorf/ui/lib/palettes';
import { CommandMenuProvider } from '@/components/command-menu';
import { Footer } from '@/components/footer';
import { LocaleProvider } from '@/components/locale-provider';
import { Navbar } from '@/components/navbar';
import { site } from '@/content/home';
import { getUI, localeOf, metaText } from '@/lib/i18n';
import { getSiteData } from '@/lib/queries';
import styles from '../globals.css?url';

export const Route = createRootRoute({
  loader: () => getSiteData(),
  head: ({ matches }) => {
    const m = metaText[localeOf(matches[matches.length - 1].pathname)];
    const image = `${site.url}/opengraph-image.png`;
    return {
      meta: [
        // without viewport-fit iOS stops the page above Safari's toolbar and draws a solid strip there
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1, viewport-fit=cover'
        },
        { title: m.title },
        { name: 'description', content: m.description },
        {
          name: 'keywords',
          content: 'Lennard Zündorf,Fullstack Product Manager,Sweden,Developer Tooling,Agentic AI'
        },
        { name: 'author', content: site.name },
        { name: 'creator', content: site.name },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:type', content: 'website' },
        { property: 'og:locale', content: m.ogLocale },
        { property: 'og:url', content: site.url },
        { property: 'og:title', content: m.title },
        { property: 'og:description', content: m.description },
        { property: 'og:site_name', content: site.name },
        { property: 'og:image', content: image },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: site.title },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: m.title },
        { name: 'twitter:description', content: m.description },
        { name: 'twitter:image', content: image }
      ],
      links: [
        ...[geist, geistMono].map((href) => ({
          rel: 'preload',
          href,
          as: 'font',
          type: 'font/woff2',
          crossOrigin: 'anonymous' as const
        })),
        { rel: 'stylesheet', href: styles },
        { rel: 'author', href: site.url },
        { rel: 'manifest', href: '/manifest.webmanifest' },
        // bump ?v= when the icon changes, Safari holds on to the old one otherwise
        // .ico first, with sizes: browsers that support SVG still pick the SVG
        { rel: 'icon', href: '/favicon.ico?v=2', sizes: '48x48' },
        { rel: 'icon', href: '/favicon.svg?v=2', type: 'image/svg+xml' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png?v=2' }
      ]
    };
  },
  component: Root
});

function Root() {
  const pathname = useLocation({ select: (l) => l.pathname });
  const lang = localeOf(pathname);
  // only linkable projects reach the navbar and the command menu
  const { projects, year } = Route.useLoaderData();
  const links = projects[lang];

  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <meta charSet='utf-8' />
        {/* here, not in head(): that keeps one tag per name, and these two share theirs */}
        <meta name='theme-color' media='(prefers-color-scheme: light)' content='#fafaf9' />
        <meta name='theme-color' media='(prefers-color-scheme: dark)' content='#0c0c0c' />
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: paletteBootScript }} />
      </head>
      <body className='min-h-screen font-sans antialiased'>
        <LocaleProvider lang={lang} ui={getUI(lang)}>
          <ThemeProvider pathname={pathname}>
            <CommandMenuProvider projects={links}>
              {/* 92px bottom padding on phones keeps the fixed navbar off the footer */}
              {/* side insets keep text off the notch; not on body, the dialog scroll lock resets that */}
              <div className='relative flex min-h-screen flex-col pr-[env(safe-area-inset-right)] pl-[env(safe-area-inset-left)] max-[619px]:pb-[calc(92px+env(safe-area-inset-bottom))]'>
                <Navbar projects={links} />
                <div className='relative z-10 flex-1'>
                  <Outlet />
                </div>
                <Footer year={year} />
              </div>
            </CommandMenuProvider>
          </ThemeProvider>
        </LocaleProvider>
        {__ON_VERCEL__ ? (
          <>
            <SpeedInsights />
            <Analytics />
          </>
        ) : null}
        <Scripts />
      </body>
    </html>
  );
}
