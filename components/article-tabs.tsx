'use client';

import * as React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

type TabProps = { label: string; children: React.ReactNode };

/** One panel inside <ArticleTabs>. Renders nothing on its own. */
export function Tab({ children }: TabProps) {
  return <>{children}</>;
}

/**
 * Tabbed block for articles:
 *   <ArticleTabs>
 *     <Tab label="npm">…</Tab>
 *     <Tab label="pnpm">…</Tab>
 *   </ArticleTabs>
 */
export function ArticleTabs({ children }: { children: React.ReactNode }) {
  const tabs = React.Children.toArray(children).filter((c): c is React.ReactElement<TabProps> =>
    React.isValidElement(c)
  );
  if (!tabs.length) return null;
  return (
    <Tabs defaultValue={tabs[0].props.label} className='my-1 w-full'>
      <TabsList className='max-w-full overflow-x-auto'>
        {tabs.map((t) => (
          <TabsTrigger key={t.props.label} value={t.props.label}>
            {t.props.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {tabs.map((t) => (
        <TabsContent key={t.props.label} value={t.props.label} className='mt-3'>
          {t.props.children}
        </TabsContent>
      ))}
    </Tabs>
  );
}
