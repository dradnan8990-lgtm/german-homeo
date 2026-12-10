import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

/**
 * Button system. One look for every action on the site.
 *  primary   – the main action on a screen (Book an appointment)
 *  secondary – a strong second action (Request a callback)
 *  outline   – quieter actions
 *  ghost     – text-like actions in menus and cards
 *  whatsapp  – WhatsApp only (brand-recognisable green, darkened to 5.2:1 for AA)
 *  inverse   – primary action on dark navy bands
 *  inverseOutline – second action on dark navy bands
 * All sizes are at least 44px tall (WCAG 2.5.8 target size).
 * Use asChild to style a <Link> or <a>: <Button asChild><Link href="/x">Go</Link></Button>
 */
export const buttonVariants = cva(
  'inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-xl font-semibold transition-colors duration-150 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-60 [&_svg]:h-[1.15em] [&_svg]:w-[1.15em] [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        primary: 'bg-green-700 text-white shadow-sm hover:bg-green-800 focus-visible:outline-green-700',
        secondary: 'bg-navy-900 text-white shadow-sm hover:bg-navy-800 focus-visible:outline-navy-900',
        outline: 'border border-navy-200 bg-white text-navy-900 hover:border-green-600 hover:bg-green-50 hover:text-green-800 focus-visible:outline-green-700',
        ghost: 'text-green-800 hover:bg-green-50 focus-visible:outline-green-700',
        whatsapp: 'bg-[#0E7A3E] text-white shadow-sm hover:bg-[#0b6532] focus-visible:outline-[#0E7A3E]',
        inverse: 'bg-green-300 text-navy-950 shadow-sm hover:bg-green-200 focus-visible:outline-green-200',
        inverseOutline: 'border border-white/30 text-white hover:border-green-300 hover:bg-white/5 hover:text-green-200 focus-visible:outline-green-200',
      },
      size: {
        sm: 'min-h-[44px] px-4 text-sm',
        md: 'min-h-[48px] px-5 text-[0.95rem]',
        lg: 'min-h-[52px] px-6 text-base',
        icon: 'h-11 w-11 p-0',
      },
      block: { true: 'w-full', false: '' },
    },
    defaultVariants: { variant: 'primary', size: 'md', block: false },
  },
);

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant, size, block, asChild = false, type, ...props },
  ref,
) {
  const Comp = asChild ? Slot : 'button';
  return (
    <Comp
      ref={ref}
      className={cn(buttonVariants({ variant, size, block }), className)}
      {...(!asChild ? { type: type ?? 'button' } : {})}
      {...props}
    />
  );
});
