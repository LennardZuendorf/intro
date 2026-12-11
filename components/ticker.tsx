import * as React from 'react';

/** "Also on my mind": slow loop, pauses on hover; the duplicate half is aria-hidden; static under reduced motion. */
export function Ticker({ items, label }: { items: string[]; label: string }) {
  const row = (hidden: boolean) =>
    items.map((item) => (
      <React.Fragment key={`${hidden}-${item}`}>
        <span aria-hidden={hidden || undefined} className='px-4'>
          {item}
        </span>
        <span aria-hidden='true' className='text-line'>
          /
        </span>
      </React.Fragment>
    ));

  return (
    <div className='flex flex-col gap-2.5'>
      <span className='mono-label'>{label}</span>
      <div className='ticker overflow-hidden border-y border-line py-3 font-mono text-sm'>
        <div className='ticker-track whitespace-nowrap'>
          <div className='flex'>{row(false)}</div>
          <div className='flex' aria-hidden='true'>
            {row(true)}
          </div>
        </div>
      </div>
    </div>
  );
}
