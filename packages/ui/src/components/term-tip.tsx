'use client';

import * as React from 'react';

/** A dotted-underlined term that explains itself on hover, focus or tap. Escape or a press elsewhere closes it. */
export function TermTip({ term, tip }: { term: string; tip: string }) {
  const [open, setOpen] = React.useState(false);
  const root = React.useRef<HTMLSpanElement | null>(null);
  const id = React.useId();

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [open]);

  return (
    <span
      ref={root}
      className='relative inline-block'
      onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setOpen(false)}
    >
      <button
        type='button'
        aria-describedby={id}
        className='m-0 cursor-help border-0 bg-transparent p-0 text-inherit underline decoration-dotted decoration-2 underline-offset-[5px]'
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={() => setOpen(true)}
      >
        {term}
      </button>
      {/* the padding bridges the gap, so the pointer can move onto the text */}
      <span
        className={`absolute top-full left-0 w-[300px] max-w-[68vw] pt-1.5 ${open ? 'visible' : 'invisible'}`}
      >
        <span
          id={id}
          role='tooltip'
          className='block rounded-xl border-2 border-border bg-card px-3.5 py-2.5 text-[13px] leading-normal text-card-foreground shadow-md'
        >
          {tip}
        </span>
      </span>
    </span>
  );
}
