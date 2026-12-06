import * as React from 'react';
import type { Metadata } from 'next';
import { ArrowLeft } from 'lucide-react';
import { H4, Muted, M } from '@/components/ui/typography';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The page you are looking for could not be found.',
  robots: {
    index: false,
    follow: false
  }
};

export default function NotFound() {
  return (
    <section className='flex w-full flex-col items-start py-16'>
      <Card className='w-full max-w-md'>
        <CardHeader>
          <Muted className='font-mono uppercase tracking-widest'>404</Muted>
          <H4>Page not found</H4>
        </CardHeader>
        <CardContent>
          <M>The page you requested could not be found.</M>
        </CardContent>
        <CardFooter>
          <Button asChild variant='neutral'>
            <Link href='/'>
              <ArrowLeft className='h-4 w-4' aria-hidden='true' />
              <span>Return home</span>
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </section>
  );
}
