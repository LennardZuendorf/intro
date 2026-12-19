import * as React from 'react';

/** Accent badge, then a 1px line to the right edge that draws in on scroll. */
export function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className='section-badge-line m-0 flex items-center gap-4 font-mono text-[13px] font-normal text-muted-foreground'>
      <span className='inline-flex items-center rounded-md border-2 border-border bg-accent px-2.5 py-0.5 font-mono text-xs font-medium text-accent-foreground'>
        {children}
      </span>
    </h2>
  );
}
