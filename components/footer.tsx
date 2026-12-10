'use client';

import Link from 'next/link';
import { useLocale } from '@/components/locale-provider';

export function Footer() {
  const { ui, lang, href, otherHref } = useLocale();
  const other = lang === 'de' ? 'en' : 'de';
  return (
    <footer className='mt-8 border-t-2 border-border font-mono text-xs text-muted-foreground'>
      <div className='mx-auto flex w-full max-w-[680px] flex-wrap items-center justify-between gap-x-6 gap-y-0 px-5 pt-3 pb-14'>
        <span>© {new Date().getFullYear()} Lennard Zündorf</span>
        <span className='flex items-center gap-5'>
          <Link
            href={otherHref(other)}
            hrefLang={other}
            lang={other}
            className='max-[619px]:inline-flex max-[619px]:min-h-11 max-[619px]:min-w-11 max-[619px]:items-center max-[619px]:justify-center'
          >
            {ui.languages[other]}
          </Link>
          <Link
            href={href('/legal')}
            className='max-[619px]:inline-flex max-[619px]:min-h-11 max-[619px]:min-w-11 max-[619px]:items-center max-[619px]:justify-center'
          >
            {ui.footer.legal}
          </Link>
        </span>
      </div>
    </footer>
  );
}
