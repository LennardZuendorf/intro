'use client';

import { Tabs as TabsPrimitive } from '@base-ui/react/tabs';
import { cn } from '../lib/utils';

type Styled<P> = Omit<P, 'className'> & { className?: string };

const Tabs = TabsPrimitive.Root;

const TabsList = ({ className, ...props }: Styled<TabsPrimitive.List.Props>) => (
  <TabsPrimitive.List
    activateOnFocus
    className={cn(
      'inline-flex h-11 items-center gap-1 rounded-lg max-[619px]:h-14 border-2 border-border bg-card p-1',
      className
    )}
    {...props}
  />
);

const TabsTrigger = ({ className, ...props }: Styled<TabsPrimitive.Tab.Props>) => (
  <TabsPrimitive.Tab
    className={cn(
      'inline-flex h-8 items-center justify-center rounded-md px-3 max-[619px]:h-full text-sm font-medium whitespace-nowrap transition-colors hover:bg-muted data-active:bg-accent data-active:text-accent-foreground',
      className
    )}
    {...props}
  />
);

const TabsContent = ({ className, ...props }: Styled<TabsPrimitive.Panel.Props>) => (
  <TabsPrimitive.Panel className={cn('mt-4', className)} {...props} />
);

export { Tabs, TabsList, TabsTrigger, TabsContent };
