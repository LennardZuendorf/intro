import * as React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { LOCALES, getUI, isLocale, localHref, type Locale } from '@/lib/i18n';
import { ProjectMark, ProjectTile } from '@/components/project-tile';
import { Button } from '@/components/ui/button';
import { allSlugs, getAllProjects, isDev, loadProject } from '@/lib/projects';
import { site } from '@/content/home';

type Params = { lang: string; slug: string };

/** Unpublished projects are not pre-rendered; preview deployments render them on demand. */
export const dynamicParams = true;

export async function generateStaticParams(): Promise<Params[]> {
  const published = (await getAllProjects()).filter((p) => p.published);
  return LOCALES.flatMap((lang) => published.map((p) => ({ lang, slug: p.slug })));
}

/** A project page is on when `published` is true. Unpublished pages preview in `next dev` and on Vercel previews. */
async function find(slug: string, lang: Locale) {
  if (!allSlugs().includes(slug)) return null;
  const project = await loadProject(slug, lang);
  return project.published || isDev() ? project : null;
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const project = await find(slug, lang);
  if (!project) return {};
  const path = `/projects/${project.slug}`;
  return {
    title: project.name,
    description: project.tagline,
    alternates: {
      canonical: `${site.url}${localHref(lang, path)}`,
      languages: { en: `${site.url}${path}`, de: `${site.url}/de${path}` }
    }
  };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const ui = getUI(lang);
  const href = (path: string) => localHref(lang, path);
  const project = await find(slug, lang);
  if (!project) notFound();

  const list = (await getAllProjects(lang)).filter((p) => p.published || isDev());
  const at = list.findIndex((p) => p.slug === project.slug);
  const prev = list[(at - 1 + list.length) % list.length];
  const next = list[(at + 1) % list.length];
  const Body = project.Body;

  const facts: [string, string][] = [
    [ui.project.facts.status, project.status],
    [ui.project.facts.role, project.role],
    [ui.project.facts.stack, project.stack],
    [ui.project.facts.worksWith, project.worksWith],
    [ui.project.facts.since, project.since]
  ];

  return (
    <div className='mx-auto flex w-full max-w-[1080px] flex-col gap-10 px-5 pt-28 pb-20'>
      <header id='top' className='flex max-w-[780px] flex-col gap-4'>
        <div className='ld mono-label' style={{ ['--d' as string]: '.05s' }}>
          <Link href={href('/#projects')}>{ui.project.crumb}</Link> / {project.name}
        </div>
        <div className='ld flex flex-wrap gap-2' style={{ ['--d' as string]: '.1s' }}>
          <span className='tag'>{ui.project.indie}</span>
          <span className='tag'>{project.kind}</span>
          <span className='tag'>{project.since}–</span>
        </div>
        <h1
          className='ld m-0 text-[48px] leading-none font-semibold tracking-[-0.035em] max-[619px]:text-[40px]'
          style={{ ['--d' as string]: '.15s' }}
        >
          {project.name}
        </h1>
        <p
          className='ld m-0 text-xl leading-[1.6] text-pretty'
          style={{ ['--d' as string]: '.25s' }}
        >
          {project.lede}
        </p>
        <div className='ld flex flex-wrap gap-3 pt-1' style={{ ['--d' as string]: '.35s' }}>
          {project.repo ? (
            <Button asChild>
              <a href={project.repo}>{ui.project.github}</a>
            </Button>
          ) : null}
          {project.site ? (
            <Button asChild variant='neutral'>
              <a href={project.site}>{new URL(project.site).host} ↗</a>
            </Button>
          ) : null}
          {project.extra.map((e) => (
            <Button key={e.href} asChild variant='neutral'>
              <a href={e.href}>{e.label} ↗</a>
            </Button>
          ))}
        </div>
      </header>

      <figure className='m-0'>
        {/* the only figure with a shadow: the hero banner, kept compact */}
        <div className='max-w-[560px] overflow-hidden rounded-xl border-2 border-border shadow-lg'>
          <ProjectTile
            tile={project.tile}
            className='w-full'
            style={{ aspectRatio: '16 / 9', fontSize: 10 }}
          />
        </div>
      </figure>

      <div className='grid items-start gap-12 [grid-template-columns:minmax(0,680px)_minmax(240px,1fr)] max-[860px]:grid-cols-1'>
        <article className='article'>
          <Body />
        </article>

        <aside className='sticky top-24 flex flex-col gap-6 max-[860px]:static'>
          <div className='overflow-hidden rounded-xl border-2 border-border bg-card shadow-md'>
            <div className='flex items-center gap-3 border-b-2 border-border bg-muted px-5 py-3.5'>
              <ProjectMark tile={project.tile} />
              <span className='font-semibold'>{project.name}</span>
            </div>
            <dl className='m-0 grid grid-cols-[84px_1fr] gap-x-2.5 gap-y-[11px] px-5 py-[18px] text-sm leading-[1.45]'>
              {facts.map(([k, v]) => (
                <React.Fragment key={k}>
                  <dt className='pt-px font-mono text-xs text-muted-foreground'>{k}</dt>
                  <dd className='m-0'>{v}</dd>
                </React.Fragment>
              ))}
            </dl>
            <div className='flex flex-col gap-2 border-t border-line px-5 py-4 text-sm'>
              {project.repo ? <a href={project.repo}>{ui.project.viewOnGithub}</a> : null}
              {project.site ? <a href={project.site}>{new URL(project.site).host}</a> : null}
            </div>
          </div>
          <nav aria-label={ui.aria.onThisPage} className='flex flex-col'>
            <span className='mono-label pb-1.5'>{ui.project.onThisPage}</span>
            {project.headings.map((h) => (
              <a
                key={h.id}
                href={`#${h.id}`}
                className='py-[5px] text-sm text-muted-foreground no-underline hover:text-foreground'
              >
                {h.label}
              </a>
            ))}
          </nav>
        </aside>
      </div>

      <nav
        aria-label={ui.aria.projects}
        className='grid max-w-[1080px] grid-cols-2 gap-4 border-t-2 border-border pt-6 max-[619px]:grid-cols-1'
      >
        {[
          { p: prev, dir: '←', label: ui.project.previous },
          { p: next, dir: '→', label: ui.project.next }
        ].map(({ p, dir, label }) => (
          <Link
            key={label}
            href={href(`/projects/${p.slug}`)}
            className='lift-sm flex flex-col gap-1 rounded-[10px] border-2 border-border bg-card px-[18px] py-3.5 no-underline'
          >
            <span className='mono-label'>{dir === '←' ? `← ${label}` : `${label} →`}</span>
            <span className='flex items-center gap-2 font-semibold'>
              <ProjectMark tile={p.tile} size={20} />
              {p.name}
            </span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
