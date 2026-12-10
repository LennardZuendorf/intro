import * as React from 'react';
import { cn } from '@/lib/utils';

interface TypographyProps {
  className?: string;
  children: React.ReactNode;
}

/** Section heading (h3, large). */
const SectionTitle: React.FC<TypographyProps> = ({ className = '', children }) => (
  <h3 className={cn('scroll-m-20 text-xl font-heading tracking-tight lg:text-2xl', className)}>
    {children}
  </h3>
);

/** Page title (h1). */
const PageTitle: React.FC<TypographyProps> = ({ className = '', children }) => (
  <h1 className={cn('scroll-m-20 text-lg font-heading tracking-tight lg:text-xl', className)}>
    {children}
  </h1>
);

/** Sub-section heading (h4). */
const SubTitle: React.FC<TypographyProps> = ({ className = '', children }) => (
  <h4 className={cn('scroll-m-20 text-base font-heading tracking-tight', className)}>{children}</h4>
);

const M: React.FC<TypographyProps> = ({ className = '', children }) => (
  <p
    className={cn('text-sm font-base leading-7 [&:not(:first-child)]:mt-1 lg:text-base', className)}
  >
    {children}
  </p>
);

export { PageTitle, SectionTitle, SubTitle, M };
