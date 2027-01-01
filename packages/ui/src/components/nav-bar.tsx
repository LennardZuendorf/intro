'use client';

import * as React from 'react';
import { cn } from '../lib/utils';

/** What the bar renders links with: a plain <a>, or the site router's link component. */
export type LinkComponent = React.ElementType<React.ComponentProps<'a'> & { href: string }>;

/** Classes of a square icon button or link in the bar. */
export const navIcon =
  'inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-md border-0 bg-transparent p-0 text-muted-foreground no-underline hover:bg-muted hover:text-foreground max-[619px]:size-11';

/** Floating navbar: sticky 16px from the top, fixed 12px from the bottom on phones. */
export function NavBar({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <header className='pointer-events-none sticky top-4 z-30 flex h-0 items-start justify-center px-3 max-[619px]:fixed max-[619px]:h-auto max-[619px]:top-auto max-[619px]:right-0 max-[619px]:bottom-[calc(12px+env(safe-area-inset-bottom))] max-[619px]:left-0'>
      <nav
        aria-label={label}
        className='ld [--d:.05s] pointer-events-auto relative flex items-center gap-1 overflow-hidden rounded-xl border-2 border-border bg-card px-2.5 py-1 shadow-sm max-[619px]:w-(--pill-width) max-[619px]:gap-0.5 max-[619px]:px-1 max-[619px]:whitespace-nowrap'
      >
        {children}
      </nav>
    </header>
  );
}

/** "← Name": the way back to the home page. Hidden on phones. */
export function NavBack({
  href,
  link: Link = 'a',
  children
}: {
  href: string;
  link?: LinkComponent;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className='inline-flex h-9 items-center rounded-md px-2.5 text-sm text-muted-foreground no-underline hover:bg-muted hover:text-foreground max-[619px]:hidden'
    >
      ← {children}
    </Link>
  );
}

export type NavLink = { label: string; href: string; active?: boolean; icon?: React.ReactNode };

/** Text links with a highlight that slides under the hovered one, and the divider after them. Hidden on phones. */
export function NavLinks({ links, link: Link = 'a' }: { links: NavLink[]; link?: LinkComponent }) {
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

  return (
    <>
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
            aria-current={l.active ? 'page' : undefined}
            className={cn(
              'relative z-10 inline-flex h-9 items-center gap-2 rounded-md px-2.5 text-sm no-underline',
              l.active ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
            )}
          >
            {l.icon}
            {l.label}
          </Link>
        ))}
      </div>
      <span aria-hidden='true' className='mx-1 h-5 w-px bg-line max-[619px]:hidden' />
    </>
  );
}

/** Opens the command menu: "⌘K" on wide screens, `text` across the free width on phones. */
export function NavMenuButton({
  label,
  text,
  onClick
}: {
  label: string;
  text: string;
  onClick: () => void;
}) {
  return (
    <button
      type='button'
      onClick={onClick}
      aria-label={label}
      className='mx-0.5 inline-flex h-8 cursor-pointer items-center gap-2 rounded-md border-2 border-border bg-background px-2.5 font-mono text-xs hover:bg-muted max-[619px]:mx-0 max-[619px]:h-11 max-[619px]:flex-1 max-[619px]:justify-center max-[619px]:text-sm'
    >
      <span className='max-[619px]:hidden'>⌘K</span>
      <span className='hidden max-[619px]:inline'>{text}</span>
    </button>
  );
}
