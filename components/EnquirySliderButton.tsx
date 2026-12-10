'use client';

import { PhoneCall } from 'lucide-react';
import { buttonVariants } from '@/components/ds/Button';
import { cn } from '@/lib/utils';
import type { VariantProps } from 'class-variance-authority';

/** Opens the callback panel (EnquirySlider listens for the event). */
export function EnquirySliderButton({
  label = 'Request a callback',
  variant = 'inverseOutline',
  size = 'lg',
  block = false,
  className,
}: { label?: string; className?: string } & VariantProps<typeof buttonVariants>) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent('open-enquiry-slider'))}
      className={cn(buttonVariants({ variant, size, block }), className)}
    >
      <PhoneCall aria-hidden="true" />
      {label}
    </button>
  );
}
