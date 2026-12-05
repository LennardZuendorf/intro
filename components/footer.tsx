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

export const Footer: React.FC<FooterProps> = ({ className = '' }) => {
  return (
    <footer className={cn('flex flex-col items-center pt-4 w-full pb-4', className)}>
      <div className='container flex flex-row items-center justify-between gap-4 px-4 sm:px-6 xl:px-8 2xl:max-w-screen-xl'>
        <div className='flex items-start gap-x-2 sm:gap-x-4'>
          <Link href={siteConfig.links.mail}>
            <Button
              variant='link'
              size='icon'
              className={cn('justify-center items-center h-auto p-0')}
            >
              <h4 className='text-xs sm:text-sm'>Mail</h4>
            </Button>
          </Link>
          <Link href={siteConfig.links.linkedin}>
            <Button variant='link' size='icon' className='justify-center items-center h-auto p-0'>
              <h4 className='text-xs sm:text-sm'>LinkedIn</h4>
            </Button>
          </Link>
          <Link href={siteConfig.links.github}>
            <Button variant='link' size='icon' className='justify-center items-center h-auto p-0'>
              <h4 className='text-xs sm:text-sm'>Github</h4>
            </Button>
          </Link>
        </div>
      </div>
      <Separator className='my-4' />
      <div>
        <div className='flex items-center gap-x-2 text-sm'>
          <div>{`© ${new Date().getFullYear()} Lennard Zündorf`}</div>
          <div>{` | `}</div>

          <Link href='/legal'>
            <h4 className='text-sm font-medium leading-none hover:underline'>legal</h4>
          </Link>
        </div>
      </div>
    </footer>
  );
};
