'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

import { siteConfig } from '@/data/site';
import { Separator } from '@/components/ui/separator';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

interface FooterProps {
  className?: string;
}

const links = [
  { label: 'Mail', href: siteConfig.links.mail },
  { label: 'LinkedIn', href: siteConfig.links.linkedin },
  { label: 'GitHub', href: siteConfig.links.github }
];

export const Footer: React.FC<FooterProps> = ({ className = '' }) => {
  return (
    <footer className={cn('mt-8 w-full border-t-2 border-border bg-background', className)}>
      <div className='mx-auto flex w-full max-w-5xl flex-col gap-4 px-4 py-6 sm:flex-row sm:items-center sm:justify-between'>
        <div className='flex flex-wrap items-center gap-2'>
          {links.map((link) => (
            <Link key={link.label} href={link.href} target='_blank' rel='noopener noreferrer'>
              <Button variant='neutral' size='sm' className='px-3 py-1'>
                {link.label}
              </Button>
            </Link>
          ))}
        </div>

        <div className='flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground'>
          <span>{`© ${new Date().getFullYear()} Lennard Zündorf`}</span>
          <span aria-hidden='true'>/</span>
          <Link href='/legal' className='underline underline-offset-4 hover:text-foreground'>
            legal
          </Link>
        </div>
      </div>
      <Separator className='h-0.5' />
    </footer>
  );
};
