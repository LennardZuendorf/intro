'use client';

import * as React from 'react';
import { useReducedMotion } from '../hooks/use-media';
import { cn } from '../lib/utils';

const STEP = 2200;

/**
 * Fades through the phrases in place, pausing under the pointer. All phrases share one grid cell, so the
 * line never changes size. Reduced motion: the whole list, separated by slashes. Screen readers always get the list.
 */
export function RotatingPhrases({ phrases }: { phrases: string[] }) {
  const reduced = useReducedMotion();
  const [index, setIndex] = React.useState(0);
  const paused = React.useRef(false);

  React.useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => {
      if (!paused.current) setIndex((i) => (i + 1) % phrases.length);
    }, STEP);
    return () => clearInterval(id);
  }, [phrases, reduced]);

  if (reduced) return <span className='text-foreground'>{phrases.join(' / ')}</span>;

  return (
    <>
      <span className='sr-only'>{phrases.join(', ')}</span>
      <span
        aria-hidden='true'
        className='inline-grid align-top text-foreground'
        onMouseEnter={() => {
          paused.current = true;
        }}
        onMouseLeave={() => {
          paused.current = false;
        }}
      >
        {phrases.map((p, i) => (
          <span
            key={p}
            className={cn(
              '[grid-area:1/1] transition-[opacity,visibility] duration-350',
              i === index ? 'visible opacity-100' : 'invisible opacity-0'
            )}
          >
            {p}
          </span>
        ))}
      </span>
    </>
  );
}
