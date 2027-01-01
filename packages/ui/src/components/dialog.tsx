'use client';

import * as React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { cn } from '../lib/utils';

const Dialog = DialogPrimitive.Root;
const DialogClose = DialogPrimitive.Close;
const DialogTitle = DialogPrimitive.Title;
const DialogDescription = DialogPrimitive.Description;

/** Centred dialog over a fading backdrop, 12px radius, 6px hard shadow. */
const DialogContent = ({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content>) => (
  <DialogPrimitive.Portal>
    <DialogPrimitive.Overlay className='peek-bd fixed inset-0 z-40 bg-overlay' />
    <DialogPrimitive.Content
      className={cn(
        'peek-in fixed top-1/2 left-1/2 z-50 flex max-h-[calc(100vh-48px)] w-[min(600px,calc(100%-32px))] -translate-x-1/2 -translate-y-1/2 flex-col overflow-y-auto rounded-xl border-2 border-border bg-card shadow-lg',
        className
      )}
      {...props}
    />
  </DialogPrimitive.Portal>
);

export { Dialog, DialogClose, DialogTitle, DialogDescription, DialogContent };
