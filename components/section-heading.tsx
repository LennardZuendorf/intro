import * as React from 'react';

/** Accent badge, an optional mono note, then a 1px line to the right edge that draws in on scroll. */
export function SectionHeading({ children, note }: { children: React.ReactNode; note?: string }) {
  return (
    <div className='section-badge-line flex items-center gap-4 font-mono text-[13px] text-muted-foreground'>
      <h2 className='m-0 inline-flex items-center rounded-md border-2 border-border bg-accent px-2.5 py-0.5 font-mono text-xs font-medium text-accent-foreground'>
        {children}
      </h2>
      {note ? <span>{note}</span> : null}
    </div>
  );
}
