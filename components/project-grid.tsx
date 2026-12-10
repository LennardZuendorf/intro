'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight, X } from 'lucide-react';
import type { ProjectSummary } from '@/lib/projects';
import { useLocale } from '@/components/locale-provider';
import { Tag } from '@/components/tag';
import { ProjectMark, ProjectTile } from '@/components/project-tile';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle
} from '@/components/ui/dialog';

const PEEK_DELAY = 650;

/** Cards in one row on wide screens (breaking out of the text column), 2 or 1 columns below. Resting a real pointer on a card for 650ms opens the quick peek. */
export function ProjectGrid({ projects }: { projects: ProjectSummary[] }) {
  const { ui, href } = useLocale();
  const [peek, setPeek] = React.useState<string | null>(null);
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const insideDialog = React.useRef(false);

  const cancel = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };

  const fine = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const arm = (slug: string) => {
    if (!fine()) return;
    cancel();
    timer.current = setTimeout(() => setPeek(slug), PEEK_DELAY);
  };

  React.useEffect(() => cancel, []);

  const active = projects.find((p) => p.slug === peek) ?? null;

  return (
    <>
      {/* breaks out of the 680px column: one row of four on wide screens */}
      <div className='relative left-1/2 grid w-[min(1080px,calc(100vw-40px))] -translate-x-1/2 grid-cols-4 gap-[18px] max-[1020px]:grid-cols-2 max-[619px]:grid-cols-1'>
        {projects.map((p) => {
          const body = (
            <>
              <ProjectTile
                tile={p.tile}
                className='gfx-drift border-b-2 border-border'
                style={{ aspectRatio: '4 / 3', fontSize: 10 }}
              />
              <div className='flex flex-1 flex-col gap-2 px-4 pt-3.5 pb-4'>
                <div className='flex items-center justify-between gap-2'>
                  <span className='flex min-w-0 items-center gap-2 text-[17px] font-bold tracking-[-0.02em]'>
                    <ProjectMark tile={p.tile} size={20} />
                    {p.name}
                  </span>
                  {(p.linkable ? p.kind : ui.card.soon) ? (
                    <span className='tag shrink-0'>{p.linkable ? p.kind : ui.card.soon}</span>
                  ) : null}
                </div>
                <span className='text-sm leading-normal text-muted-foreground'>{p.summary}</span>
                <span className='mt-auto flex flex-wrap items-center justify-between gap-1.5 pt-1'>
                  <span className='flex flex-wrap gap-[5px]'>
                    {p.tags.map((t) => (
                      <Tag key={t} id={t} />
                    ))}
                  </span>
                  {p.linkable ? (
                    <span className='group-hover:translate-x-1 flex items-center gap-1 text-sm font-semibold transition-transform'>
                      {ui.card.readMore} <ArrowRight className='size-4' aria-hidden='true' />
                    </span>
                  ) : null}
                </span>
              </div>
              <span
                aria-hidden='true'
                className='peekbar pointer-events-none absolute right-0 bottom-0 left-0 h-[3px] bg-accent-foreground'
                style={{ background: 'var(--foreground)' }}
              />
            </>
          );
          const cls =
            'card-link group lift relative flex flex-col overflow-hidden rounded-xl bg-card text-card-foreground no-underline';
          return p.linkable ? (
            <Link
              key={p.slug}
              href={href(`/projects/${p.slug}`)}
              className={cls}
              onMouseEnter={() => arm(p.slug)}
              onMouseLeave={cancel}
            >
              {body}
            </Link>
          ) : (
            <div key={p.slug} className={cls}>
              {body}
            </div>
          );
        })}
      </div>

      <Dialog
        open={active !== null}
        onOpenChange={(o) => {
          if (!o) setPeek(null);
        }}
      >
        {active ? (
          <DialogContent
            className='max-w-[560px]'
            onPointerEnter={() => {
              insideDialog.current = true;
            }}
            onPointerLeave={() => {
              if (insideDialog.current) {
                insideDialog.current = false;
                setPeek(null);
              }
            }}
          >
            <ProjectTile
              tile={active.tile}
              className='w-full border-b-2 border-border'
              style={{ aspectRatio: '16 / 9', fontSize: 10 }}
            />
            <div className='flex flex-col gap-3 p-5'>
              <div className='flex items-center justify-between gap-3'>
                <DialogTitle className='m-0 text-xl font-bold tracking-[-0.02em]'>
                  {active.name}
                </DialogTitle>
                <span className='flex items-center gap-2'>
                  <span className='rounded-md border-2 border-border bg-accent px-[7px] py-px font-mono text-[11px] text-accent-foreground'>
                    {active.status}
                  </span>
                  <DialogClose
                    aria-label={ui.aria.close}
                    className='inline-flex size-8 cursor-pointer items-center justify-center rounded-md border-2 border-border bg-card hover:bg-muted'
                  >
                    <X className='size-4' aria-hidden='true' />
                  </DialogClose>
                </span>
              </div>
              <DialogDescription className='m-0 text-[15px] leading-normal'>
                {active.tagline}
              </DialogDescription>
              <ul className='m-0 flex list-none flex-col gap-1.5 p-0 text-sm'>
                {active.highlights.map((h) => (
                  <li key={h} className='flex gap-2.5'>
                    <span className='font-mono text-muted-foreground'>—</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <span className='mono-label'>{active.stack}</span>
              <div className='flex flex-wrap items-center gap-3 pt-1'>
                {active.linkable ? (
                  <Link
                    href={href(`/projects/${active.slug}`)}
                    className='lift-sm inline-flex h-10 items-center gap-2 rounded-md border-2 border-border bg-accent px-3.5 text-sm font-semibold text-accent-foreground no-underline'
                  >
                    {ui.peek.open} <ArrowRight className='size-4' aria-hidden='true' />
                  </Link>
                ) : null}
                {active.site ? (
                  <a
                    href={active.site}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='text-sm'
                  >
                    {new URL(active.site).host} ↗
                  </a>
                ) : null}
                {active.repo ? (
                  <a
                    href={active.repo}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='text-sm'
                  >
                    {ui.project.github} ↗
                  </a>
                ) : null}
              </div>
            </div>
          </DialogContent>
        ) : null}
      </Dialog>
    </>
  );
}
