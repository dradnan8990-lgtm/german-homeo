'use client';

import { useEffect } from 'react';
import { openBooking } from '@/components/booking/openBooking';
import { track } from '@/lib/track';

/** On /consultation the booking dialog opens by itself, so visitors land straight in the form. */
export default function AutoOpenBooking() {
  useEffect(() => {
    track('consultation_page_view');
    const t = window.setTimeout(() => openBooking({ from: 'consultation_page' }), 150);
    return () => window.clearTimeout(t);
  }, []);
  return null;
}
