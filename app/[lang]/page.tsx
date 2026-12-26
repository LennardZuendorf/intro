import * as React from 'react';
import Link from 'next/link';
import { HeroGrid } from '@/components/hero-grid';
import { NameDecode } from '@/components/name-decode';
import { RotatingPhrases } from '@/components/rotating-phrases';
import { TermTip } from '@/components/term-tip';
import { ToolGrid } from '@/components/tool-grid';
import { SectionHeading } from '@/components/section-heading';
import { ProjectGrid } from '@/components/project-grid';
import { ProjectMark } from '@/components/project-tile';
import { CopyButton } from '@/components/copy-button';
import { site } from '@/content/home';
import { getAllProjects, toSummary } from '@/lib/projects';
import { hasLinkableProjects } from '@/lib/project-visibility';
import { getHome, getUI, isLocale, localHref, metaText } from '@/lib/i18n';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

const roman = ['i.', 'ii.', 'iii.', 'iv.', 'v.'];
const para = 'm-0 text-[17px] leading-[1.75] text-pretty';
const aside = 'm-0 font-mono text-sm leading-[1.7] text-muted-foreground';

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
    address: { '@type': 'PostalAddress', addressCountry: 'SE' },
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
          <div className='ld [--d:.15s] flex flex-col gap-2.5'>
            <NameDecode name={site.name} />
            <p className='m-0 font-mono text-sm leading-[1.6] text-muted-foreground'>
              {ui.home.rolePrefix} <RotatingPhrases phrases={home.roles} />
            </p>
          </div>
          {/* above the later .ld siblings, so the tooltip is not covered */}
          <div className='ld [--d:.35s] relative z-10 flex flex-col gap-4 text-[19px] leading-[1.6]'>
            <p className='m-0'>
              {home.intro.before}
              <TermTip term={home.intro.term} tip={home.intro.tip} />
              {home.intro.after}
            </p>
            <p className='m-0'>{home.intro.more}</p>
          </div>
          <div className='ld [--d:.5s] flex items-center gap-3 font-mono text-[13px] text-muted-foreground'>
            <span
              aria-hidden='true'
              className='live-dot relative size-2.5 rounded-full bg-foreground'
            />
            <span>{home.status}</span>
          </div>
        </header>

        <section id='now' className='reveal flex scroll-mt-28 flex-col gap-5'>
          <SectionHeading note={home.now.date}>{ui.sections.now}</SectionHeading>
          {home.now.text.map((p) => (
            <p key={p} className={para}>
              {p}
            </p>
          ))}
          <p className={aside}>
            {ui.home.alsoOnMyMind}: {home.now.topics.join(' / ')}.
          </p>
        </section>

        <section id='about' className='reveal flex scroll-mt-28 flex-col gap-5'>
          <SectionHeading>{ui.sections.about}</SectionHeading>
          <p className={para}>{home.about}</p>
          <ol className='m-0 mt-1 flex list-none flex-col p-0'>
            {home.principles.map((b, i) => (
              <li
                key={b}
                className='flex items-baseline gap-4 border-t border-line py-3.5 last:border-b'
              >
                <span className='w-6 flex-none font-mono text-xs text-muted-foreground'>
                  {roman[i]}
                </span>
                <span className='text-base leading-[1.6]'>{b}</span>
              </li>
            ))}
          </ol>
        </section>

        <section id='building' className='reveal flex scroll-mt-28 flex-col gap-5'>
          <SectionHeading>{ui.sections.building}</SectionHeading>
          <p className={para}>{home.building.text}</p>
          {/* published projects have their own pages; until then the cards link out */}
          {showProjects ? (
            <ProjectGrid projects={projects} />
          ) : (
            <ul className='m-0 flex list-none flex-col gap-3.5 p-0'>
              {home.building.entries.map((e) => (
                <li key={e.name}>
                  <a
                    href={e.href}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='lift flex flex-col gap-3 rounded-xl bg-card px-5 py-[18px] text-card-foreground no-underline'
                  >
                    <span className='flex items-center gap-3 text-[17px] font-semibold'>
                      <span className='inline-flex size-11 flex-none overflow-hidden rounded-lg border-2 border-border bg-border shadow-sm'>
                        <ProjectMark tile={e.tile} size={40} bleed />
                      </span>
                      {e.name} ↗
                    </span>
                    <span className='text-base leading-normal'>{e.line}</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
          <p className={aside}>
            {ui.home.alsoTinkering}: <RotatingPhrases phrases={home.building.tinkering} />
          </p>
          <a
            href={site.github}
            target='_blank'
            rel='noopener noreferrer'
            className='inline-flex min-h-11 items-center self-start text-[15px]'
          >
            {ui.home.everythingElse} ↗
          </a>
        </section>

        <section id='tools' className='reveal flex scroll-mt-28 flex-col gap-5'>
          <SectionHeading>{ui.sections.tools}</SectionHeading>
          <ToolGrid tools={home.tools} linkLabel={ui.project.github} />
        </section>

        <section id='work' className='reveal flex scroll-mt-28 flex-col gap-5'>
          <SectionHeading>{ui.sections.work}</SectionHeading>
          {home.workText.map((p) => (
            <p key={p} className={para}>
              {p}
            </p>
          ))}
          <div className='flex flex-col'>
            {home.work.map((w) => (
              <div
                key={w.dates}
                className='flex flex-wrap gap-x-6 gap-y-2 border-b border-line py-4'
              >
                <span className='w-[120px] flex-none pt-1 font-mono text-xs text-muted-foreground max-[619px]:w-full'>
                  {w.dates}
                </span>
                <div className='flex min-w-[min(300px,100%)] flex-1 flex-col gap-1 text-base leading-[1.55]'>
                  {w.role ? <span className='font-bold'>{w.role}</span> : null}
                  {w.company ? (
                    <span className='font-mono text-[13px] leading-[1.6] text-muted-foreground'>
                      {w.company}
                    </span>
                  ) : null}
                  {w.line ? <span>{w.line}</span> : null}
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
          <p className={para}>{home.contact}</p>
          <div className='flex flex-wrap items-center gap-4'>
            <a
              href={`mailto:${site.email}`}
              className='inline-flex min-h-11 items-center text-[22px] font-medium tracking-[-0.01em]'
            >
              {site.email}
            </a>
            <CopyButton value={site.email} />
            <a
              href={site.linkedin}
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex min-h-11 items-center text-[22px] font-medium tracking-[-0.01em]'
            >
              LinkedIn ↗
            </a>
          </div>
        </section>
      </div>
    </>
  );
}
