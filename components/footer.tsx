import Link from 'next/link';

export function Footer() {
  return (
    <footer className='mx-auto flex w-full max-w-[680px] flex-wrap justify-between gap-4 px-5 pb-14 font-mono text-xs text-muted-foreground'>
      <span className='w-full border-t border-line pt-5' aria-hidden='true' />
      <span className='-mt-3'>© {new Date().getFullYear()} Lennard Zündorf</span>
      <Link href='/legal' className='-mt-3'>
        Legal
      </Link>
    </footer>
  );
}
