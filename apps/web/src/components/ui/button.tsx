import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';

import { cn } from '@/lib/utils';

// Prototype reference: .btn, .btn-pri, .btn-forest, .btn-ghost, .btn-danger (fh.css).
const buttonVariants = cva(
  [
    'inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-md border font-sans font-medium whitespace-nowrap transition-colors',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
    'disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50',
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      variant: {
        /** Primary action: ink fill. */
        default:
          'border-primary bg-primary text-primary-foreground hover:border-ink-deep hover:bg-ink-deep',
        /** Confirming evidence-backed actions. */
        forest:
          'border-forest bg-forest text-paper hover:border-forest-ink hover:bg-forest-ink hover:text-paper',
        /** The prototype's standard button: paper with a strong rule. */
        outline:
          'border-line-2 bg-card text-foreground hover:bg-accent hover:text-accent-foreground',
        ghost:
          'border-transparent bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground',
        /** Destructive actions read as text, not as a red block. */
        destructive: 'border-brick-line bg-card text-destructive hover:bg-brick-tint',
        link: 'border-transparent text-forest underline-offset-4 hover:text-forest-ink hover:underline',
      },
      size: {
        default: 'h-8 px-3 text-[0.84375rem]',
        sm: 'h-7 px-2 text-small',
        lg: 'h-10 px-[18px] text-body',
        icon: 'size-8',
      },
    },
    // Applied after size classes, so a text link drops the button's height and padding.
    compoundVariants: [{ variant: 'link', className: 'h-auto px-0' }],
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

type ButtonProps = React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    /** Render the child element (e.g. a link) with button styling. */
    asChild?: boolean;
  };

function Button({
  className,
  variant = 'default',
  size = 'default',
  asChild = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot.Root : 'button';

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Button, buttonVariants };
