import * as React from 'react';
import { Badge } from '@/components/ui/badge';

/** Accent badge, then a 1px line to the right edge that draws in on scroll. */
export function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className='section-badge-line m-0 flex items-center gap-4 font-mono text-[13px] font-normal text-muted-foreground'>
      <Badge>{children}</Badge>
    </h2>
  );
}
