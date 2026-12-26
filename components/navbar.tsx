'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import { Moon, Palette, Sun } from 'lucide-react';
import { useCommandMenu } from '@/components/command-menu';
import { useLocale } from '@/components/locale-provider';
import { GithubIcon, LinkedinIcon } from '@/components/icons';
import { ProjectMark } from '@/components/project-tile';
import { stripLocale } from '@/lib/i18n';
import { homeSections } from '@/lib/project-visibility';
import type { ProjectLink } from '@/lib/projects';
import { site } from '@/content/home';
import { cn } from '@/lib/utils';

const ib =
  'inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-md border-0 bg-transparent p-0 text-muted-foreground no-underline hover:bg-muted hover:text-foreground max-[619px]:size-11';

/** Floating navbar: sticky 16px from the top, fixed 12px from the bottom on phones. */
export function Navbar({ projects }: { projects: ProjectLink[] }) {
  const pathname = stripLocale(usePathname());
  const { ui, href } = useLocale();
  const onProject = pathname.startsWith('/projects/');
  const { setOpen, openAt } = useCommandMenu();
  const { resolvedTheme, setTheme } = useTheme();

  // sliding highlight under the hovered link
  const hl = React.useRef<HTMLSpanElement | null>(null);
  const hlOn = (e: React.MouseEvent<HTMLElement>) => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || !hl.current) return;
    const t = e.currentTarget;
    hl.current.style.left = `${t.offsetLeft}px`;
    hl.current.style.width = `${t.offsetWidth}px`;
    hl.current.style.opacity = '1';
  };
  const hlOff = () => {
    if (hl.current) hl.current.style.opacity = '0';
  };

  const links: { label: string; tile?: ProjectLink['tile']; href: string; on: boolean }[] =
    onProject
      ? projects.map((p) => ({
          label: p.name,
          tile: p.tile,
          href: href(`/projects/${p.slug}`),
          on: pathname === `/projects/${p.slug}`
        }))
      : homeSections.map((id) => ({
          label: ui.nav[id],
          href: href(`/#${id}`),
          on: false
        }));

  return (
    <header className='pointer-events-none sticky top-4 z-30 flex h-0 items-start justify-center px-3 max-[619px]:fixed max-[619px]:h-auto max-[619px]:top-auto max-[619px]:right-0 max-[619px]:bottom-3 max-[619px]:left-0'>
      <nav
        aria-label={ui.aria.main}
        className='ld [--d:.05s] pointer-events-auto relative flex items-center gap-1 overflow-hidden rounded-xl border-2 border-border bg-card p-1 shadow-sm max-[619px]:gap-0.5 max-[619px]:p-1 max-[619px]:whitespace-nowrap'
      >
        <Link
          href={href('/')}
          aria-label={onProject ? `← ${site.name}` : ui.aria.home}
          className='inline-flex h-9 shrink-0 items-center gap-2 rounded-md px-1.5 text-sm text-muted-foreground no-underline hover:bg-muted hover:text-foreground max-[619px]:h-11 max-[619px]:px-2.5 max-[349px]:hidden'
        >
          {/* the icon follows the site's theme toggle, not the system theme */}
          <Image
            src='/img/zuendorf-icon-light.svg'
            alt=''
            width={24}
            height={24}
            className='dark:hidden'
          />
          <Image
            src='/img/zuendorf-icon-dark.svg'
            alt=''
            width={24}
            height={24}
            className='hidden dark:block'
          />
          {onProject ? <span className='max-[619px]:hidden'>← {site.name}</span> : null}
        </Link>
        <div className='relative flex items-center max-[619px]:hidden' onMouseLeave={hlOff}>
          <span
            ref={hl}
            aria-hidden='true'
            className='pointer-events-none absolute top-0 left-0 h-9 w-0 rounded-md bg-muted opacity-0 transition-[left,width,opacity] duration-200'
          />
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onMouseEnter={hlOn}
              aria-current={l.on ? 'page' : undefined}
              className={cn(
                'relative z-10 inline-flex h-9 items-center gap-2 rounded-md px-2.5 text-sm no-underline',
                l.on ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {l.tile ? <ProjectMark tile={l.tile} size={16} /> : null}
              {l.label}
            </Link>
          ))}
        </div>
        <span aria-hidden='true' className='mx-1 h-5 w-px bg-line max-[619px]:hidden' />
        <button
          type='button'
          onClick={() => setOpen(true)}
          aria-label={ui.menu.open}
          className='mx-0.5 inline-flex h-8 cursor-pointer items-center gap-2 rounded-md border-2 border-border bg-background px-2.5 font-mono text-xs hover:bg-muted max-[619px]:h-11 max-[619px]:px-4 max-[619px]:text-sm'
        >
          <span className='max-[619px]:hidden'>⌘K</span>
          <span className='hidden max-[619px]:inline'>{ui.menu.button}</span>
        </button>
        <a
          className={ib}
          href={site.github}
          aria-label={ui.aria.github}
          target='_blank'
          rel='noopener noreferrer'
        >
          <GithubIcon size={18} />
        </a>
        <a
          className={ib}
          href={site.linkedin}
          aria-label={ui.aria.linkedin}
          target='_blank'
          rel='noopener noreferrer'
        >
          <LinkedinIcon size={18} />
        </a>

        <button
          type='button'
          className={cn(ib, 'hidden max-[619px]:inline-flex')}
          aria-label={ui.menu.groups.palette}
          onClick={() => openAt('palette')}
        >
          <Palette className='size-5' aria-hidden='true' />
        </button>
        <button
          type='button'
          className={ib}
          aria-label={ui.aria.theme}
          onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
        >
          <Sun className='hidden size-4 max-[619px]:size-5 dark:block' aria-hidden='true' />
          <Moon className='size-4 max-[619px]:size-5 dark:hidden' aria-hidden='true' />
        </button>
      </nav>
    </header>
  );
}
