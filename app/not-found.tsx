import * as React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The page you are looking for could not be found.',
  robots: { index: false, follow: false }
};

export default function NotFound() {
  return (
    <section className='mx-auto flex w-full max-w-[680px] flex-col items-start gap-5 px-5 py-28'>
      <span className='mono-label'>404</span>
      <h1 className='m-0 text-[40px] leading-tight font-semibold tracking-[-0.04em]'>
        Page not found
      </h1>
      <p className='m-0 text-[17px] leading-relaxed'>The page you requested could not be found.</p>
      <Button asChild variant='neutral'>
        <Link href='/'>
          <ArrowLeft className='size-4' aria-hidden='true' />
          Return home
        </Link>
      </Button>
    </section>
  );
}
