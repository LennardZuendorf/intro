import React from 'react';
import type { Metadata, Viewport } from 'next';
import '../globals.css';
import { Provider } from '@/components/provider-theme';
import { CommandMenuProvider } from '@/components/command-menu';
import { Footer } from '@/components/footer';
import { Navbar } from '@/components/navbar';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from '@vercel/analytics/react';
import { geist, geistMono, newsreader } from '../fonts';
import { notFound } from 'next/navigation';
import { LocaleProvider } from '@/components/locale-provider';
import { LOCALES, getUI, isLocale, metaText, type Locale } from '@/lib/i18n';
import { cn } from '@zuendorf/ui/lib/utils';
import { site } from '@/content/home';
import { getAllProjects, toSummary, type ProjectLink } from '@/lib/projects';
import { paletteBootScript } from '@zuendorf/ui/lib/palettes';

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fafaf9' },
    { media: '(prefers-color-scheme: dark)', color: '#0c0c0c' }
  ],
  width: 'device-width',
  initialScale: 1,
  // without it iOS stops the page above Safari's toolbar and draws a solid strip there
  viewportFit: 'cover'
};

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const m = metaText[lang];
  return {
    metadataBase: new URL(site.url),
    title: { default: m.title, template: `%s | ${site.name}` },
    description: m.description,
    keywords: [
      'Lennard Zündorf',
      'Fullstack Product Manager',
      'Sweden',
      'Developer Tooling',
      'Agentic AI'
    ],
    authors: [{ name: site.name, url: site.url }],
    creator: site.name,
    openGraph: {
      type: 'website',
      locale: m.ogLocale,
      url: site.url,
      title: m.title,
      description: m.description,
      siteName: site.name
    },
    twitter: { card: 'summary_large_image', title: m.title, description: m.description },
    robots: { index: true, follow: true },
    // bump ?v= when the icon changes, Safari holds on to the old one otherwise
    // .ico first, with sizes: browsers that support SVG still pick the SVG
    icons: {
      icon: [
        { url: '/favicon.ico?v=2', sizes: '48x48' },
        { url: '/favicon.svg?v=2', type: 'image/svg+xml' }
      ],
      apple: '/apple-touch-icon.png?v=2'
    }
  };
}

export default async function RootLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  if (!isLocale(raw)) notFound();
  const lang: Locale = raw;
  const ui = getUI(lang);
  // only linkable projects reach the navbar and the command menu
  const links: ProjectLink[] = (await getAllProjects(lang))
    .map(toSummary)
    .filter((p) => p.linkable)
    .map(({ slug, name, tile }) => ({ slug, name, tile }));

  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: paletteBootScript }} />
      </head>
      <body
        className={cn(
          'min-h-screen font-sans antialiased',
          geist.variable,
          geistMono.variable,
          newsreader.variable
        )}
      >
        <LocaleProvider lang={lang} ui={ui}>
          <Provider>
            <CommandMenuProvider projects={links}>
              {/* 92px bottom padding on phones keeps the fixed navbar off the footer */}
              {/* side insets keep text off the notch; not on body, the dialog scroll lock resets that */}
              <div className='relative flex min-h-screen flex-col pr-[env(safe-area-inset-right)] pl-[env(safe-area-inset-left)] max-[619px]:pb-[calc(92px+env(safe-area-inset-bottom))]'>
                <Navbar projects={links} />
                <div className='relative z-10 flex-1'>{children}</div>
                <Footer />
              </div>
            </CommandMenuProvider>
          </Provider>
        </LocaleProvider>
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
