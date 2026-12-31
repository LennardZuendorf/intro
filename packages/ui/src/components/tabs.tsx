'use client';

import * as React from 'react';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import { cn } from '../lib/utils';

const Tabs = TabsPrimitive.Root;

const TabsList = ({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.List>) => (
  <TabsPrimitive.List
    className={cn(
      'inline-flex h-11 items-center gap-1 rounded-lg max-[619px]:h-14 border-2 border-border bg-card p-1',
      className
    )}
    {...props}
  />
);

const TabsTrigger = ({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>) => (
  <TabsPrimitive.Trigger
    className={cn(
      'inline-flex h-8 items-center justify-center rounded-md px-3 max-[619px]:h-full text-sm font-medium whitespace-nowrap transition-colors hover:bg-muted data-[state=active]:bg-accent data-[state=active]:text-accent-foreground',
      className
    )}
    {...props}
  />
);

const TabsContent = ({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) => (
  <TabsPrimitive.Content className={cn('mt-4', className)} {...props} />
);

export { Tabs, TabsList, TabsTrigger, TabsContent };
