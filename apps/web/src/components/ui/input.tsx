import * as React from 'react';

import { cn } from '@/lib/utils';

// Prototype reference: .inp (fh.css). 34px high, copper focus, brick border when invalid.
function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        'h-[34px] w-full min-w-0 rounded-md border border-input bg-card px-2.5 font-sans text-body text-foreground transition-colors placeholder:text-muted-foreground',
        'file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-small file:font-medium file:text-foreground',
        'focus-visible:border-ring focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring',
        'aria-invalid:border-destructive',
        'disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-50',
        className,
      )}
      {...props}
    />
  );
}

export { Input };
