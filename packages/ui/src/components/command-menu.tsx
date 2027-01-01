'use client';

import * as React from 'react';
import { Command } from 'cmdk';
import { Drawer } from 'vaul';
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
  const groups = [...new Set(items.map((i) => i.group))];

  const list = (
    <Command
      label={labels.title}
      className='flex flex-col'
      onKeyDown={(e) => {
        // Backspace on an empty field steps back out of a sub-page
        if (onBack && e.key === 'Backspace' && search === '') {
          e.preventDefault();
          onBack();
        }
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
        <Command.Input
          value={search}
          onValueChange={onSearch}
          placeholder={labels.placeholder}
          aria-label={labels.searchLabel}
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
      <Command.List className='flex max-h-[400px] flex-col overflow-y-auto px-4 py-3'>
        <Command.Empty className='px-3 py-6 text-center text-sm text-muted-foreground'>
          {labels.empty}
        </Command.Empty>
        {groups.map((g) => (
          <Command.Group
            key={g}
            heading={g}
            className='[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:pb-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:text-muted-foreground'
          >
            {items
              .filter((i) => i.group === g)
              .map((i) => (
                <Command.Item
                  key={i.id}
                  value={`${i.group} ${i.label}`}
                  keywords={i.keywords ? i.keywords.split(' ') : undefined}
                  onSelect={i.run}
                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-md px-3 text-sm data-[selected=true]:bg-muted ${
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
                </Command.Item>
              ))}
          </Command.Group>
        ))}
      </Command.List>
    </Command>
  );

  if (phone) {
    return (
      <Drawer.Root open={open} onOpenChange={(o) => (o ? onOpen() : onClose())}>
        <Drawer.Portal>
          <Drawer.Overlay className='fixed inset-0 z-[60] bg-overlay' />
          <Drawer.Content
            // no keyboard pops up on open: the field is not focused on phones
            onOpenAutoFocus={(e) => e.preventDefault()}
            // floats where the navbar pill sits; vaul's ::after would fill the gap below it
            className='fixed inset-x-0 bottom-0 z-[70] mx-auto mb-[calc(12px+env(safe-area-inset-bottom))] w-(--pill-width) overflow-hidden rounded-xl border-2 border-border bg-card shadow-sm outline-none [--initial-transform:calc(100%+48px)] after:!hidden'
          >
            <Drawer.Title className='sr-only'>{labels.button}</Drawer.Title>
            <Drawer.Description className='sr-only'>{labels.description}</Drawer.Description>
            {list}
          </Drawer.Content>
        </Drawer.Portal>
      </Drawer.Root>
    );
  }

  return (
    <Dialog open={open} onOpenChange={(o) => (o ? onOpen() : onClose())}>
      <DialogContent className='top-24 max-w-[520px] translate-y-0 overflow-hidden p-0 [animation:none]'>
        <DialogTitle className='sr-only'>{labels.title}</DialogTitle>
        <DialogDescription className='sr-only'>{labels.description}</DialogDescription>
        {list}
      </DialogContent>
    </Dialog>
  );
}
