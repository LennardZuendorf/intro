'use client';

import * as React from 'react';

const GLYPHS = '!<>-_\\/[]{}=+*^?#%&$@01';

/**
 * Letters resolve from random symbols, left to right, in ~1.5s (38ms ticks). Replays on hover.
 * The real name stays in the h1 (aria-label); the decode is visual only. Server renders the plain name.
 */
export function NameDecode({ name }: { name: string }) {
  const [text, setText] = React.useState(name);
  const timer = React.useRef<ReturnType<typeof setInterval> | null>(null);

  const run = React.useCallback(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (timer.current) clearInterval(timer.current);
    const total = 1500;
    const start = performance.now();
    timer.current = setInterval(() => {
      const progress = Math.min(1, (performance.now() - start) / total);
      const keep = Math.floor(progress * name.length);
      setText(
        name
          .split('')
          .map((ch, i) =>
            i < keep || ch === ' ' ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
          )
          .join('')
      );
      if (progress >= 1 && timer.current) {
        clearInterval(timer.current);
        setText(name);
      }
    }, 38);
  }, [name]);

  React.useEffect(() => {
    run();
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [run]);

  return (
    <h1
      aria-label={name}
      onMouseEnter={run}
      className='m-0 cursor-default text-[40px] leading-[1.05] font-semibold tracking-[-0.04em] sm:text-[56px]'
    >
      <span aria-hidden='true'>{text}</span>
    </h1>
  );
}
