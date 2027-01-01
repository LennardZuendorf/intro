import * as React from 'react';
import { cn } from '../lib/utils';

const Card = ({ className, ...props }: React.ComponentProps<'div'>) => (
  <div
    className={cn(
      'rounded-lg border-2 border-border bg-card text-card-foreground shadow-md',
      className
    )}
    {...props}
  />
);

const CardHeader = ({ className, ...props }: React.ComponentProps<'div'>) => (
  <div className={cn('flex flex-col gap-1.5 p-5', className)} {...props} />
);

const CardTitle = ({ className, ...props }: React.ComponentProps<'h2'>) => (
  <h2 className={cn('text-xl leading-tight font-semibold tracking-tight', className)} {...props} />
);

const CardDescription = ({ className, ...props }: React.ComponentProps<'p'>) => (
  <p className={cn('text-sm text-muted-foreground', className)} {...props} />
);

const CardContent = ({ className, ...props }: React.ComponentProps<'div'>) => (
  <div className={cn('p-5 pt-0', className)} {...props} />
);

export { Card, CardHeader, CardTitle, CardDescription, CardContent };
