import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../lib/utils';

/** Neobrutalism button: 2px border, 3px hard shadow, lifts on hover, presses into the shadow. */
const buttonVariants = cva(
  'lift-sm inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md border-2 border-border font-semibold no-underline transition-[transform,box-shadow] duration-150 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground',
        neutral: 'bg-card text-foreground',
        accent: 'bg-accent text-accent-foreground'
      },
      size: {
        default: 'h-10 px-4 text-sm max-[619px]:h-11',
        sm: 'h-8 px-3 text-sm'
      }
    },
    defaultVariants: { variant: 'default', size: 'default' }
  }
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<'button'> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : 'button';
  return <Comp className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}

export { Button };
