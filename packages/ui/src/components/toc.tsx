'use client';

import * as React from 'react';
import { cn } from '../lib/utils';

/** "On this page": a card matching the facts card, with the section in view marked. */
export function Toc({ title, items }: { title: string; items: { id: string; label: string }[] }) {
  const [active, setActive] = React.useState<string | null>(items[0]?.id ?? null);

  React.useEffect(() => {
    const heads = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => el !== null);
    if (!heads.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        // the topmost heading inside the upper part of the viewport wins
        const seen = entries.filter((e) => e.isIntersecting);
        if (seen.length)
          setActive(
            seen.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0].target.id
          );
      },
      { rootMargin: '-96px 0px -65% 0px' }
    );
    heads.forEach((h) => io.observe(h));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav
      aria-label={title}
      className='overflow-hidden rounded-xl border-2 border-border bg-card shadow-sm'
    >
      <span className='mono-label block border-b-2 border-border bg-muted px-5 py-3'>{title}</span>
      <ol className='m-0 flex list-none flex-col p-2'>
        {items.map((h, i) => (
          <li key={h.id}>
            <a
              href={`#${h.id}`}
              aria-current={active === h.id ? 'location' : undefined}
              className={cn(
                'flex items-baseline gap-3 rounded-md px-3 py-2 text-sm no-underline max-[619px]:min-h-11 max-[619px]:items-center transition-colors hover:bg-muted',
                active === h.id ? 'bg-muted font-medium text-foreground' : 'text-muted-foreground'
              )}
            >
              <span className='font-mono text-[11px] opacity-60'>
                {String(i + 1).padStart(2, '0')}
              </span>
              {h.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
