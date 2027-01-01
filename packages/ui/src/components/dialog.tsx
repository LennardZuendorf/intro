'use client';

import { Dialog as DialogPrimitive } from '@base-ui/react/dialog';
import { cn } from '../lib/utils';

const Dialog = DialogPrimitive.Root;
const DialogClose = DialogPrimitive.Close;
const DialogTitle = DialogPrimitive.Title;
const DialogDescription = DialogPrimitive.Description;

/** Centred dialog over a fading backdrop, 12px radius, 6px hard shadow. */
const DialogContent = ({
  className,
  ...props
}: Omit<DialogPrimitive.Popup.Props, 'className'> & { className?: string }) => (
  <DialogPrimitive.Portal>
    <DialogPrimitive.Backdrop className='peek-bd fixed inset-0 z-40 bg-overlay' />
    <DialogPrimitive.Popup
      className={cn(
        'peek-in fixed top-1/2 left-1/2 z-50 flex max-h-[calc(100vh-48px)] w-[min(600px,calc(100%-32px))] -translate-x-1/2 -translate-y-1/2 flex-col overflow-y-auto rounded-xl border-2 border-border bg-card shadow-lg',
        className
      )}
      {...props}
    />
  </DialogPrimitive.Portal>
);

export { Dialog, DialogClose, DialogTitle, DialogDescription, DialogContent };
