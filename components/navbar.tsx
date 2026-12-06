'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import * as Popover from '@radix-ui/react-popover';
import { Moon, Sun } from 'lucide-react';
import { useCommandMenu } from '@/components/command-menu';
import { usePalette } from '@/components/provider-theme';
import { usePhone } from '@/hooks/use-media';
import { PALETTES } from '@/lib/palettes';
import { navLinks, site } from '@/content/home';
import { cn } from '@/lib/utils';

const GithubIcon = () => (
  <svg width='16' height='16' viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'>
    <path d='M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.18 1.84 1.18 3.1 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z' />
  </svg>
);

const LinkedinIcon = () => (
  <svg
    width='16'
    height='16'
    viewBox='0 0 24 24'
    fill='none'
    stroke='currentColor'
    strokeWidth='2'
    strokeLinecap='round'
    strokeLinejoin='round'
    aria-hidden='true'
  >
    <path d='M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z' />
    <rect width='4' height='12' x='2' y='9' />
    <circle cx='4' cy='4' r='2' />
  </svg>
);

const ib =
  'inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-md border-0 bg-transparent p-0 text-muted-foreground no-underline hover:bg-muted hover:text-foreground max-[619px]:size-8';

/**
 * Floating navbar: sticky 16px from the top, fixed 12px from the bottom on phones.
 * The 2px line along its bottom edge fills with page scroll.
 */
export function Navbar({
  projects
}: {
  projects: { slug: string; name: string; linkable: boolean }[];
}) {
  const pathname = usePathname();
  const onProject = pathname.startsWith('/projects/');
  const { setOpen } = useCommandMenu();
  const { resolvedTheme, setTheme } = useTheme();
  const { palette, setPalette } = usePalette();
  const phone = usePhone();
  const [palOpen, setPalOpen] = React.useState(false);

  // sliding highlight under the hovered link
  const wrap = React.useRef<HTMLDivElement | null>(null);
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

  const links = onProject
    ? [
        ...projects
          .filter((p) => p.linkable)
          .map((p) => ({
            label: p.name,
            href: `/projects/${p.slug}`,
            on: pathname === `/projects/${p.slug}`
          }))
      ]
    : navLinks.map((l) => ({ label: l.label, href: `/#${l.id}`, on: false }));

  return (
    <header className='pointer-events-none sticky top-4 z-30 flex h-0 items-start justify-center px-3 max-[619px]:fixed max-[619px]:h-auto max-[619px]:top-auto max-[619px]:right-0 max-[619px]:bottom-3 max-[619px]:left-0'>
      <nav
        aria-label='Main'
        className='ld pointer-events-auto relative flex items-center gap-1 overflow-hidden rounded-xl border-2 border-border bg-card p-1 shadow-sm max-[619px]:gap-0.5 max-[619px]:p-[3px] max-[619px]:whitespace-nowrap'
        style={{ ['--d' as string]: '.05s' }}
      >
        {onProject ? (
          <Link
            href='/'
            className='inline-flex h-9 items-center rounded-md px-2.5 text-sm text-muted-foreground no-underline hover:bg-muted hover:text-foreground max-[619px]:hidden'
          >
            ← {site.name}
          </Link>
        ) : null}
        <div
          ref={wrap}
          className='relative flex items-center max-[619px]:hidden'
          onMouseLeave={hlOff}
        >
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
                'relative z-10 inline-flex h-9 items-center rounded-md px-2.5 text-sm no-underline',
                l.on ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {l.label}
            </Link>
          ))}
        </div>
        <span aria-hidden='true' className='mx-1 h-5 w-px bg-line max-[619px]:hidden' />
        <button
          type='button'
          onClick={() => setOpen(true)}
          aria-label='Open command menu'
          className='mx-0.5 inline-flex h-8 cursor-pointer items-center gap-2 rounded-md border-2 border-border bg-background px-2.5 font-mono text-xs hover:bg-muted max-[619px]:h-7'
        >
          <span className='max-[619px]:hidden'>⌘K</span>
          <span className='hidden max-[619px]:inline'>Menu</span>
        </button>
        <a
          className={ib}
          href={site.github}
          aria-label='GitHub'
          target='_blank'
          rel='noopener noreferrer'
        >
          <GithubIcon />
        </a>
        <a
          className={ib}
          href={site.linkedin}
          aria-label='LinkedIn'
          target='_blank'
          rel='noopener noreferrer'
        >
          <LinkedinIcon />
        </a>

        <Popover.Root open={palOpen} onOpenChange={setPalOpen}>
          <Popover.Trigger className={ib} aria-label='Choose colour palette'>
            <span
              aria-hidden='true'
              className='block size-3.5 rounded-full border-2 border-border bg-accent'
            />
          </Popover.Trigger>
          <Popover.Portal>
            <Popover.Content
              side={phone ? 'top' : 'bottom'}
              sideOffset={12}
              collisionPadding={12}
              className='z-[35] grid w-[min(360px,calc(100vw-24px))] grid-cols-3 gap-1.5 rounded-xl border-2 border-border bg-card p-2 shadow-md max-[619px]:grid-cols-2'
            >
              {PALETTES.map((p) => (
                <button
                  key={p.id}
                  type='button'
                  onClick={() => {
                    setPalette(p.id);
                    setPalOpen(false);
                  }}
                  aria-pressed={palette === p.id}
                  className={cn(
                    'flex h-10 min-w-0 cursor-pointer items-center gap-2 rounded-md border-2 px-2.5 text-[13px] font-medium hover:bg-muted max-[619px]:h-11',
                    palette === p.id
                      ? 'border-border bg-muted'
                      : 'border-transparent bg-transparent'
                  )}
                >
                  <span
                    aria-hidden='true'
                    className='size-4 shrink-0 rounded-full border-2 border-border'
                    style={{
                      background: `linear-gradient(135deg, var(--background) 50%, ${p.light} 50%)`
                    }}
                  />
                  {p.label}
                </button>
              ))}
            </Popover.Content>
          </Popover.Portal>
        </Popover.Root>

        <button
          type='button'
          className={ib}
          aria-label='Toggle theme'
          onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
        >
          <Sun className='hidden size-4 dark:block' aria-hidden='true' />
          <Moon className='size-4 dark:hidden' aria-hidden='true' />
        </button>
        <span
          aria-hidden='true'
          className='scroll-progress absolute right-0 bottom-0 left-0 h-0.5 bg-foreground'
        />
      </nav>
    </header>
  );
}
