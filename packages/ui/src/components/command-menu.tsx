'use client';

import * as React from 'react';
import { Autocomplete } from '@base-ui/react/autocomplete';
import { Drawer } from '@base-ui/react/drawer';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from './dialog';
import { usePhone } from '../hooks/use-media';
import { cn } from '../lib/utils';

const chip =
  'h-7 shrink-0 cursor-pointer rounded-md border border-line px-2 font-mono text-[11px] text-muted-foreground hover:border-border hover:text-foreground';

export type CommandItem = {
  id: string;
  group: string;
  label: string;
  hint?: string;
  /** Phones have no room for a long hint. */
  hideHintOnPhone?: boolean;
  icon?: React.ReactNode;
  keywords?: string;
  run: () => void;
};

export type CommandMenuLabels = {
  title: string;
  description: string;
  /** Title on phones, where the menu is a drawer. */
  button: string;
  searchLabel: string;
  placeholder: string;
  empty: string;
  back: string;
  close: string;
  esc: string;
};

type Group = { value: string; items: CommandItem[] };

/** Every typed word has to appear in the label, the group or the keywords. */
export const matches = (item: CommandItem, query: string) => {
  const text = `${item.group} ${item.label} ${item.keywords ?? ''}`.toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .every((word) => text.includes(word));
};

/** The ⌘K menu: a dialog on wide screens, a drawer above the navbar on phones. The site brings items and texts. */
export function CommandMenu({
  open,
  onOpen,
  onClose,
  onBack,
  search,
  onSearch,
  items,
  labels
}: {
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
  /** Set on a sub-page: shows the back button, and Backspace on an empty field calls it. */
  onBack?: () => void;
  search: string;
  onSearch: (value: string) => void;
  items: CommandItem[];
  labels: CommandMenuLabels;
}) {
  const phone = usePhone();
  const input = React.useRef<HTMLInputElement | null>(null);
  const popup = React.useRef<HTMLDivElement | null>(null);
  const groups: Group[] = [...new Set(items.map((i) => i.group))].map((g) => ({
    value: g,
    items: items.filter((i) => i.group === g)
  }));

  const list = (
    <Autocomplete.Root
      inline
      open
      autoHighlight='always'
      keepHighlight
      items={groups}
      filter={matches}
      itemToStringValue={(i: CommandItem) => i.label}
      value={search}
      onValueChange={(value, { reason }) => {
        // picking an item runs it, its label does not belong in the field
        if (reason !== 'item-press') onSearch(value);
      }}
    >
      <div className='flex items-center gap-2 border-b-2 border-border pr-4 pl-7'>
        {onBack ? (
          <button
            type='button'
            onClick={onBack}
            className={cn(chip, phone && 'h-9 min-w-9')}
            aria-label={labels.back}
          >
            {phone ? '←' : `← ${labels.back}`}
          </button>
        ) : null}
        <Autocomplete.Input
          ref={input}
          placeholder={labels.placeholder}
          aria-label={labels.searchLabel}
          onKeyDown={(e) => {
            // Backspace on an empty field steps back out of a sub-page
            if (onBack && e.key === 'Backspace' && search === '') {
              e.preventDefault();
              onBack();
            }
          }}
          className='h-[52px] min-w-0 flex-1 border-0 bg-transparent text-base text-ellipsis outline-none'
        />
        <button
          type='button'
          onClick={onClose}
          className={cn(chip, phone && 'h-9 min-w-9')}
          aria-label={phone ? labels.close : undefined}
        >
          {phone ? '✕' : labels.esc}
        </button>
      </div>
      <Autocomplete.Empty className='px-7 py-9 text-center text-sm text-muted-foreground empty:hidden'>
        {labels.empty}
      </Autocomplete.Empty>
      <Autocomplete.List
        aria-label={labels.title}
        className='flex max-h-[400px] scroll-py-3 flex-col overflow-y-auto px-4 py-3 data-empty:hidden'
      >
        {(g: Group) => (
          <Autocomplete.Group key={g.value} items={g.items}>
            <Autocomplete.GroupLabel className='px-3 pt-3 pb-1.5 font-mono text-[11px] text-muted-foreground'>
              {g.value}
            </Autocomplete.GroupLabel>
            <Autocomplete.Collection>
              {(i: CommandItem) => (
                <Autocomplete.Item
                  key={i.id}
                  value={i}
                  onClick={i.run}
                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-md px-3 text-sm data-highlighted:bg-muted ${
                    phone ? 'h-12' : 'h-11'
                  }`}
                >
                  <span className='flex items-center gap-3'>
                    {i.icon ? (
                      <span className='flex size-5 shrink-0 items-center justify-center text-muted-foreground'>
                        {i.icon}
                      </span>
                    ) : null}
                    {i.label}
                  </span>
                  {i.hint && !(phone && i.hideHintOnPhone) ? (
                    <span className='font-mono text-[11px] text-muted-foreground'>{i.hint}</span>
                  ) : null}
                </Autocomplete.Item>
              )}
            </Autocomplete.Collection>
          </Autocomplete.Group>
        )}
      </Autocomplete.List>
    </Autocomplete.Root>
  );

  if (phone) {
    return (
      <Drawer.Root open={open} onOpenChange={(o) => (o ? onOpen() : onClose())}>
        <Drawer.Portal>
          <Drawer.Backdrop className='fixed inset-0 z-[60] bg-overlay opacity-[calc(1-var(--drawer-swipe-progress))] transition-opacity duration-300 data-ending-style:opacity-0 data-starting-style:opacity-0 data-swiping:duration-0' />
          <Drawer.Viewport className='fixed inset-0 z-[70] flex items-end justify-center pb-[calc(12px+env(safe-area-inset-bottom))]'>
            <Drawer.Popup
              ref={popup}
              // no keyboard pops up on open: the sheet takes the focus on phones, not the field
              initialFocus={popup}
              // floats where the navbar pill sits
              className='w-(--pill-width) translate-y-(--drawer-swipe-movement-y) overflow-hidden rounded-xl border-2 border-border bg-card shadow-sm outline-none transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] data-ending-style:translate-y-[calc(100%+48px)] data-starting-style:translate-y-[calc(100%+48px)] data-swiping:duration-0 motion-reduce:transition-none'
            >
              <Drawer.Title className='sr-only'>{labels.button}</Drawer.Title>
              <Drawer.Description className='sr-only'>{labels.description}</Drawer.Description>
              <Drawer.Content>{list}</Drawer.Content>
            </Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.Root>
    );
  }

  return (
    <Dialog open={open} onOpenChange={(o) => (o ? onOpen() : onClose())}>
      <DialogContent
        initialFocus={input}
        className='top-24 max-w-[520px] translate-y-0 overflow-hidden p-0 [animation:none]'
      >
        <DialogTitle className='sr-only'>{labels.title}</DialogTitle>
        <DialogDescription className='sr-only'>{labels.description}</DialogDescription>
        {list}
      </DialogContent>
    </Dialog>
  );
}
