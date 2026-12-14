import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';

import { cn } from '@/lib/utils';

// Prototype reference: .tag, .t-forest, .t-copper, .t-brick, .t-ink and .ai (fh.css).
// Status must never rely on colour alone: always pair a badge with a text label.
const badgeVariants = cva(
  'inline-flex w-fit shrink-0 items-center gap-[5px] rounded-sm border font-sans whitespace-nowrap [&>svg]:pointer-events-none [&>svg]:size-3',
  {
    variants: {
      variant: {
        default: 'h-[22px] border-line-2 bg-card px-1.5 text-[0.78125rem] font-medium text-ink-2',
        forest:
          'h-[22px] border-forest-line bg-forest-tint px-1.5 text-[0.78125rem] font-medium text-forest-ink',
        copper:
          'h-[22px] border-copper-line bg-copper-tint px-1.5 text-[0.78125rem] font-medium text-copper-ink',
        brick:
          'h-[22px] border-brick-line bg-brick-tint px-1.5 text-[0.78125rem] font-medium text-brick',
        ink: 'h-[22px] border-ink bg-ink px-1.5 text-[0.78125rem] font-medium text-parch',
        /** Marks AI-generated content so people can tell it apart from human input. */
        ai: 'border-dashed border-copper-line-2 bg-transparent px-[5px] py-px font-mono text-[0.71875rem] font-medium tracking-[0.04em] text-copper-ink uppercase',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

type BadgeProps = React.ComponentProps<'span'> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean };

function Badge({ className, variant = 'default', asChild = false, ...props }: BadgeProps) {
  const Comp = asChild ? Slot.Root : 'span';

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
