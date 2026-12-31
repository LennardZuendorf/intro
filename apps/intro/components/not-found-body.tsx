'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { useLocale } from '@/components/locale-provider';
import { Button } from '@zuendorf/ui/components/button';

export function NotFoundBody() {
  const { ui, href } = useLocale();
  return (
    <section className='mx-auto flex w-full max-w-[680px] flex-col items-start gap-5 px-6 py-28'>
      <span className='mono-label'>404</span>
      <h1 className='m-0 text-[40px] leading-tight font-semibold tracking-[-0.04em]'>
        {ui.notFound.title}
      </h1>
      <p className='m-0 text-[17px] leading-relaxed'>{ui.notFound.text}</p>
      <Button asChild variant='neutral'>
        <Link href={href('/')}>
          <ArrowLeft className='size-4' aria-hidden='true' />
          {ui.notFound.home}
        </Link>
      </Button>
    </section>
  );
}
