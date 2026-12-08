'use client';

import Link from 'next/link';
import { useLocale } from '@/components/locale-provider';

export function Footer() {
  const { ui, lang, href, otherHref } = useLocale();
  const other = lang === 'de' ? 'en' : 'de';
  return (
    <footer className='mt-8 border-t-2 border-border font-mono text-xs text-muted-foreground'>
      <div className='mx-auto flex w-full max-w-[680px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 pt-5 pb-14'>
        <span>© {new Date().getFullYear()} Lennard Zündorf</span>
        <span className='flex items-center gap-5'>
          <Link href={otherHref(other)} hrefLang={other} lang={other}>
            {ui.languages[other]}
          </Link>
          <Link href={href('/legal')}>{ui.footer.legal}</Link>
        </span>
      </div>
    </footer>
  );
}
