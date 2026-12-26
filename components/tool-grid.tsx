import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import type { ToolEntry } from '@/content/home';

/**
 * Side projects as small cards: the project card frame without a media panel. The only colour is
 * the icon's corner square, so tags have no dots. Four in a row on wide screens, then 2, then 1.
 */
export function ToolGrid({ tools, linkLabel }: { tools: ToolEntry[]; linkLabel: string }) {
  const frame =
    'flex h-full flex-col gap-3 rounded-xl border-2 border-border bg-card p-4 text-card-foreground no-underline';
  return (
    <ul className='relative left-1/2 m-0 grid w-[min(1080px,calc(100vw-40px))] -translate-x-1/2 list-none grid-cols-4 gap-[18px] p-0 max-[1020px]:grid-cols-2 max-[619px]:grid-cols-1'>
      {tools.map((t) => {
        const body = (
          <>
            <span className='flex items-center gap-3'>
              <Image src={t.icon} alt='' width={40} height={40} className='flex-none' />
              <span className='min-w-0 text-[15px] leading-tight font-bold tracking-[-0.02em]'>
                {t.name}
              </span>
            </span>
            <span className='text-sm leading-normal text-muted-foreground'>{t.line}</span>
            <span className='mt-auto flex flex-wrap items-center justify-between gap-1.5 pt-1'>
              <span className='flex flex-wrap gap-[5px]'>
                {t.tags.map((tag) => (
                  <span key={tag} className='tag'>
                    {tag}
                  </span>
                ))}
              </span>
              {t.href ? (
                <span className='flex items-center gap-1 text-sm font-semibold'>
                  {linkLabel} <ArrowRight className='size-4' aria-hidden='true' />
                </span>
              ) : null}
            </span>
          </>
        );
        return (
          <li key={t.name}>
            {t.href ? (
              <a
                href={t.href}
                target='_blank'
                rel='noopener noreferrer'
                className={`lift ${frame}`}
              >
                {body}
              </a>
            ) : (
              <div className={`shadow-md ${frame}`}>{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
