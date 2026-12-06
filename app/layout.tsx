import React from 'react';
import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Provider } from '@/components/provider-theme';
import { CommandMenuProvider } from '@/components/command-menu';
import { Footer } from '@/components/footer';
import { Navbar } from '@/components/navbar';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from '@vercel/analytics/react';
import { geist, geistMono } from './fonts';
import { cn } from '@/lib/utils';
import { site } from '@/content/home';
import { getAllProjects, toSummary } from '@/lib/projects';
import { paletteBootScript } from '@/lib/palettes';

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fafaf9' },
    { media: '(prefers-color-scheme: dark)', color: '#0c0c0c' }
  ],
  width: 'device-width',
  initialScale: 1
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  keywords: ['Lennard Zündorf', 'Product Manager', 'Stockholm', 'Developer Tooling', 'Agentic AI'],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: site.url,
    title: site.title,
    description: site.description,
    siteName: site.name
  },
  twitter: { card: 'summary_large_image', title: site.title, description: site.description },
  robots: { index: true, follow: true },
  icons: { icon: '/favicon.ico', apple: '/img/logo.png' },
  alternates: { canonical: site.url }
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const projects = (await getAllProjects()).map(toSummary);
  const links = projects.map((p) => ({ slug: p.slug, name: p.name, linkable: p.linkable }));

  return (
    <html lang='en' suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: paletteBootScript }} />
      </head>
      <body
        className={cn('min-h-screen font-sans antialiased', geist.variable, geistMono.variable)}
      >
        <Provider>
          <CommandMenuProvider projects={links}>
            {/* 72px bottom padding on phones keeps the fixed navbar off the footer */}
            <div className='relative flex min-h-screen flex-col max-[619px]:pb-[72px]'>
              <Navbar projects={links} />
              <div className='relative z-10 flex-1'>{children}</div>
              <Footer />
            </div>
          </CommandMenuProvider>
        </Provider>
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
