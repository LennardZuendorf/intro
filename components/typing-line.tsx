'use client';

import * as React from 'react';
import { useLocale } from '@/components/locale-provider';

/** "Product manager who …" (localised prefix) types and deletes the phrases. Reduced motion: first phrase, static. */
export function TypingLine({ phrases }: { phrases: string[] }) {
  const { ui } = useLocale();
  const [text, setText] = React.useState(phrases[0] ?? '');

  React.useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let word = 0;
    let n = phrases[0].length;
    let dir: 1 | -1 = -1;
    let hold = 34; // ticks of 70ms ≈ 2.4s
    const id = setInterval(() => {
      if (hold > 0) {
        hold -= 1;
        return;
      }
      n += dir;
      if (dir === -1 && n <= 0) {
        word = (word + 1) % phrases.length;
        dir = 1;
        n = 0;
      } else if (dir === 1 && n >= phrases[word].length) {
        n = phrases[word].length;
        dir = -1;
        hold = 34;
      }
      setText(phrases[word].slice(0, n));
    }, 70);
    return () => clearInterval(id);
  }, [phrases]);

  return (
    <p className='m-0 min-h-[22px] font-mono text-sm text-muted-foreground'>
      {ui.home.rolePrefix} <span className='text-foreground'>{text}</span>
      <span className='caret' aria-hidden='true' />
    </p>
  );
}
