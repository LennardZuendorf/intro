'use client';

import * as React from 'react';
import Link from 'next/link';
import { ToggleColor } from '@/components/custom/toggle-color';
import { siteConfig } from '@/data/site';

export const Nav: React.FC = () => {
  return (
    <header className='sticky top-0 z-50 w-full border-b-2 border-border bg-background'>
      <div className='mx-auto flex h-14 w-full max-w-5xl items-center justify-between gap-4 px-4'>
        <Link
          href='/'
          className='rounded-base border-2 border-border bg-main px-2 py-1 font-mono text-xs font-bold uppercase tracking-widest text-main-foreground shadow-shadow transition-all hover:translate-x-boxShadowX hover:translate-y-boxShadowY hover:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2'
        >
          zuendorf.me
        </Link>

        <nav aria-label='Sections' className='flex items-center gap-1 sm:gap-2'>
          {siteConfig.navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className='rounded-base px-2 py-1 font-mono text-[0.7rem] uppercase tracking-wider transition-colors hover:bg-main/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:text-xs'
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
