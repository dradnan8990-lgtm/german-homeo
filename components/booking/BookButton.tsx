'use client';

import type { ReactNode } from 'react';
import { openBooking } from '@/components/booking/openBooking';

/**
 * A "Book" button that opens the booking dialog. It is a real link to /consultation,
 * so it still works if JavaScript has not loaded yet.
 */
export default function BookButton({
  children,
  className,
  concern,
  from,
  onOpen,
}: {
  children: ReactNode;
  className?: string;
  concern?: string;
  from?: string;
  onOpen?: () => void;
}) {
  return (
    <a
      href="/consultation"
      className={className}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        onOpen?.();
        openBooking({ concern, from });
      }}
    >
      {children}
    </a>
  );
}
