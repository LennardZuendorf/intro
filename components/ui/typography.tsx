import * as React from 'react';
import { cn } from '@/lib/utils';

interface TypographyProps {
  className?: string;
  children: React.ReactNode;
}

interface VariantTypographyProps extends TypographyProps {
  type?: 'foreground' | 'default';
}

const H1: React.FC<TypographyProps> = ({ className = '', children }) => (
  <h1
    className={cn(
      'scroll-m-20 font-title text-4xl font-black tracking-tight text-balance lg:text-5xl',
      className
    )}
  >
    {children}
  </h1>
);

const H2: React.FC<TypographyProps> = ({ className = '', children }) => (
  <h2
    className={cn(
      'scroll-m-20 font-title text-2xl font-black tracking-tight lg:text-3xl',
      className
    )}
  >
    {children}
  </h2>
);

const H3: React.FC<TypographyProps> = ({ className = '', children }) => (
  <h3 className={cn('scroll-m-20 text-xl font-heading tracking-tight lg:text-2xl', className)}>
    {children}
  </h3>
);

const H4: React.FC<TypographyProps> = ({ className = '', children }) => (
  <h4 className={cn('scroll-m-20 text-lg font-heading tracking-tight lg:text-xl', className)}>
    {children}
  </h4>
);

const H5: React.FC<TypographyProps> = ({ className = '', children }) => (
  <h5 className={cn('scroll-m-20 text-base font-heading tracking-tight', className)}>{children}</h5>
);

const H6: React.FC<TypographyProps> = ({ className = '', children }) => (
  <h6 className={cn('scroll-m-20 text-sm font-heading tracking-tight', className)}>{children}</h6>
);

const Lead: React.FC<VariantTypographyProps> = ({ className = '', children, type = 'default' }) => (
  <p
    className={cn('scroll-m-20 text-lg font-bold tracking-tight lg:text-xl', className, {
      'text-muted-foreground': type === 'default',
      'text-foreground': type === 'foreground'
    })}
  >
    {children}
  </p>
);

const LQuote: React.FC<TypographyProps> = ({ className = '', children }) => (
  <blockquote
    className={cn('mt-6 border-l-4 border-border pl-6 text-lg font-bold lg:text-xl', className)}
  >
    {children}
  </blockquote>
);

const Quote: React.FC<TypographyProps> = ({ className = '', children }) => (
  <blockquote className={cn('mt-4 border-l-4 border-border pl-4 text-sm lg:text-base', className)}>
    {children}
  </blockquote>
);

const L: React.FC<TypographyProps> = ({ className = '', children }) => (
  <p className={cn('text-base font-heading xl:text-lg', className)}>{children}</p>
);

const M: React.FC<TypographyProps> = ({ className = '', children }) => (
  <p
    className={cn('text-sm font-base leading-7 [&:not(:first-child)]:mt-1 lg:text-base', className)}
  >
    {children}
  </p>
);

const S: React.FC<TypographyProps> = ({ className = '', children }) => (
  <small className={cn('text-xs font-base leading-none lg:text-sm', className)}>{children}</small>
);

const XS: React.FC<TypographyProps> = ({ className = '', children }) => (
  <small className={cn('text-[0.7rem] leading-none lg:text-xs', className)}>{children}</small>
);

const SMuted: React.FC<TypographyProps> = ({ className = '', children }) => (
  <p className={cn('text-[0.7rem] text-muted-foreground lg:text-xs', className)}>{children}</p>
);

const Muted: React.FC<TypographyProps> = ({ className = '', children }) => (
  <p className={cn('text-xs text-muted-foreground lg:text-sm', className)}>{children}</p>
);

const Code: React.FC<TypographyProps> = ({ className = '', children }) => (
  <p className={cn(className)}>
    <code className='rounded-base border-2 border-border bg-muted px-1.5 py-0.5 font-mono text-xs font-bold lg:text-sm'>
      {children}
    </code>
  </p>
);

export { H1, H2, H3, H4, H5, H6, Lead, LQuote, Quote, L, M, S, XS, Muted, SMuted, Code };
