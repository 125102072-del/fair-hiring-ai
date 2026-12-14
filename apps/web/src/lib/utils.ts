import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

/**
 * tailwind-merge only knows Tailwind's default scales. Custom tokens declared in
 * globals.css must be registered here; otherwise, for example, `text-page-title`
 * would be treated as a text colour and silently removed next to `text-foreground`.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        'display',
        'page-title',
        'section',
        'lede',
        'body',
        'small',
        'label',
        'meta',
        'numeral',
      ],
      shadow: ['float'],
    },
  },
});

/**
 * Combines conditional class names and resolves conflicting Tailwind utilities,
 * so a caller's `className` reliably overrides a component's defaults.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
