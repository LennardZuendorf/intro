import * as React from 'react';
import Link from 'next/link';
import { HeroGrid } from '@/components/hero-grid';
import { NameDecode } from '@/components/name-decode';
import { TypingLine } from '@/components/typing-line';
import { SectionHeading } from '@/components/section-heading';
import { ProjectGrid } from '@/components/project-grid';
import { Ticker } from '@/components/ticker';
import { CopyButton } from '@/components/copy-button';
import { site } from '@/content/home';
import { getAllProjects, toSummary } from '@/lib/projects';
import { hasLinkableProjects } from '@/lib/project-visibility';
import { getHome, getUI, isLocale, localHref, metaText } from '@/lib/i18n';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

const roman = ['i.', 'ii.', 'iii.', 'iv.', 'v.'];

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    alternates: {
      canonical: `${site.url}${localHref(lang, '/')}`,
      languages: { en: site.url, de: `${site.url}/de`, 'x-default': site.url }
    },
    description: metaText[lang].description
  };
}

export default async function Home({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const home = getHome(lang);
  const ui = getUI(lang);
  const projects = (await getAllProjects(lang)).map(toSummary);
  const showProjects = hasLinkableProjects(projects);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    url: site.url,
    jobTitle: 'Fullstack Product Manager',
    description: metaText[lang].description,
    inLanguage: lang,
    worksFor: { '@type': 'Organization', name: 'DIB Travel' },
    address: { '@type': 'PostalAddress', addressLocality: 'Uppsala', addressCountry: 'SE' },
    sameAs: [site.linkedin, site.github]
  };

  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroGrid />

      <div className='relative mx-auto flex w-full max-w-[680px] flex-col gap-[72px] px-5 pt-24 pb-24'>
        <header id='top' className='flex flex-col gap-6'>
          <div className='ld flex flex-col gap-2.5' style={{ ['--d' as string]: '.15s' }}>
            <NameDecode name={site.name} />
            <TypingLine phrases={home.typing} />
          </div>
          <p
            className='ld m-0 text-[19px] leading-[1.6] text-pretty'
            style={{ ['--d' as string]: '.35s' }}
          >
            {home.intro}
          </p>
          <div
            className='ld flex items-center gap-3 font-mono text-[13px] text-muted-foreground'
            style={{ ['--d' as string]: '.5s' }}
          >
            <span
              aria-hidden='true'
              className='live-dot relative size-2.5 rounded-full bg-foreground'
            />
            <span>{home.status}</span>
          </div>
        </header>

        <section id='about' className='reveal flex scroll-mt-28 flex-col gap-5'>
          <SectionHeading>{ui.sections.about}</SectionHeading>
          {home.about.map((p, i) => (
            <p
              key={p}
              className={`m-0 text-[17px] leading-[1.75] text-pretty ${
                i > 0 ? 'text-muted-foreground' : ''
              }`}
            >
              {p}
            </p>
          ))}
          <ol className='m-0 mt-1 flex list-none flex-col p-0'>
            {home.beliefs.map((b, i) => (
              <li
                key={b}
                className={`flex items-baseline gap-4 border-t border-line py-3.5 ${
                  i === home.beliefs.length - 1 ? 'border-b' : ''
                }`}
              >
                <span className='w-6 flex-none font-mono text-xs text-muted-foreground'>
                  {roman[i]}
                </span>
                <span className='text-base leading-[1.6]'>{b}</span>
              </li>
            ))}
          </ol>
        </section>

        <section id='now' className='reveal flex scroll-mt-28 flex-col gap-5'>
          <SectionHeading>{ui.sections.now}</SectionHeading>
          <ul className='m-0 flex list-none flex-col gap-2.5 p-0 text-base leading-[1.6]'>
            {home.now.map((n) => (
              <li key={n} className='flex gap-3.5'>
                <span className='font-mono text-muted-foreground'>—</span>
                <span>{n}</span>
              </li>
            ))}
          </ul>
        </section>

        {showProjects ? (
          <section id='projects' className='reveal flex scroll-mt-28 flex-col gap-5'>
            <SectionHeading>{ui.sections.projects}</SectionHeading>
            <ProjectGrid projects={projects} />
            <div className='mt-2'>
              <Ticker items={home.ticker} label={ui.home.alsoOnMyMind} />
            </div>
          </section>
        ) : (
          <div className='reveal'>
            <Ticker items={home.ticker} label={ui.home.alsoOnMyMind} />
          </div>
        )}

        <section id='work' className='reveal flex scroll-mt-28 flex-col gap-5'>
          <SectionHeading>{ui.sections.work}</SectionHeading>
          <div className='flex flex-col'>
            {home.work.map((w) => (
              <div
                key={w.role}
                className='flex flex-wrap gap-x-6 gap-y-2 border-b border-line py-4'
              >
                <span className='w-[120px] flex-none pt-1 font-mono text-xs text-muted-foreground max-[619px]:w-full'>
                  {w.dates}
                </span>
                <div className='flex min-w-[min(300px,100%)] flex-1 flex-col gap-0.5'>
                  <span className='text-base font-bold'>{w.role}</span>
                  {w.line ? (
                    <span className='text-[15px] leading-normal text-muted-foreground'>
                      {w.line}
                    </span>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
          <Link
            href={site.linkedin}
            className='inline-flex min-h-11 items-center self-start text-[15px]'
          >
            {ui.home.fullHistory} ↗
          </Link>
        </section>

        <section id='contact' className='reveal flex scroll-mt-28 flex-col gap-5'>
          <SectionHeading>{ui.sections.contact}</SectionHeading>
          <p className='m-0 text-[17px] leading-[1.75] text-pretty'>{home.contact}</p>
          <div className='flex flex-wrap items-center gap-4'>
            <a
              href={`mailto:${site.email}`}
              className='inline-flex min-h-11 items-center text-[22px] font-medium tracking-[-0.01em]'
            >
              {site.email}
            </a>
            <CopyButton value={site.email} />
          </div>
        </section>
      </div>
    </>
  );
}
