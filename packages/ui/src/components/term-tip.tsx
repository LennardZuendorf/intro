'use client';

import { Popover } from '@base-ui/react/popover';

/** A dotted-underlined term that explains itself on hover, tap or Enter. Escape or a press elsewhere closes it. */
export function TermTip({ term, tip }: { term: string; tip: string }) {
  return (
    <Popover.Root>
      <Popover.Trigger
        openOnHover
        delay={0}
        className='m-0 cursor-help border-0 bg-transparent p-0 text-inherit underline decoration-dotted decoration-2 underline-offset-[5px]'
      >
        {term}
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner align='start' sideOffset={6} className='z-20'>
          <Popover.Popup
            // the text has nothing to focus, so focus stays on the term
            initialFocus={false}
            className='w-[300px] max-w-[68vw] rounded-xl border-2 border-border bg-card px-3.5 py-2.5 text-[13px] leading-normal text-card-foreground shadow-md outline-none'
          >
            <Popover.Description className='m-0'>{tip}</Popover.Description>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
