'use client';

import * as React from 'react';
import Link from 'next/link';
import { ToggleColor } from '@/components/custom/toggle-color';
import { siteConfig } from '@/data/site';

export const Nav: React.FC = () => {
  return (
    <header className='sticky top-0 z-50 w-full border-b border-border/40 bg-background/70 backdrop-blur supports-[backdrop-filter]:bg-background/60'>
      <div className='container mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-4'>
        <Link
          href='/'
          className='font-title text-lg font-black tracking-tight transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm'
        >
          zuendorf.me
        </Link>
        <nav aria-label='Sections' className='flex items-center gap-1 sm:gap-2'>
          {siteConfig.navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className='rounded-md px-2 py-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:text-sm'
            >
              {item.label}
            </a>
          ))}
          <div className='ml-1'>
            <ToggleColor />
          </div>
        </nav>
      </div>
    </header>
  );
};
