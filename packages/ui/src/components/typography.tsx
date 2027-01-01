import * as React from 'react';
import { cn } from '../lib/utils';

type Props = { className?: string; children: React.ReactNode };

/** Page title (h1). */
export const PageTitle = ({ className, children }: Props) => (
  <h1 className={cn('scroll-m-20 text-lg tracking-tight lg:text-xl', className)}>{children}</h1>
);

/** Section heading (h3, large). */
export const SectionTitle = ({ className, children }: Props) => (
  <h3 className={cn('scroll-m-20 text-xl tracking-tight lg:text-2xl', className)}>{children}</h3>
);

/** Sub-section heading (h4). */
export const SubTitle = ({ className, children }: Props) => (
  <h4 className={cn('scroll-m-20 text-base tracking-tight', className)}>{children}</h4>
);

/** Body paragraph. */
export const M = ({ className, children }: Props) => (
  <p className={cn('text-sm leading-7 [&:not(:first-child)]:mt-1 lg:text-base', className)}>
    {children}
  </p>
);
