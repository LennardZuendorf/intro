'use client';

import * as React from 'react';
import { usePathname } from 'next/navigation';
import { ThemeProvider } from '@zuendorf/ui/components/theme-provider';

/** Feeds the shared theme provider from the Next.js router. */
export function Provider({ children }: { children: React.ReactNode }) {
  return <ThemeProvider pathname={usePathname()}>{children}</ThemeProvider>;
}
