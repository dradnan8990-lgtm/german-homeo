'use client';

import { PhoneCall } from 'lucide-react';

/** Opens the callback slide-in panel (EnquirySlider listens for the event). */
export function EnquirySliderButton({ label = 'Get a callback' }: { label?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent('open-enquiry-slider'))}
      className="inline-flex min-h-[52px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-white px-4 sm:px-5 text-[15px] sm:text-base font-semibold text-gray-900 shadow-sm transition hover:bg-green-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-300 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900"
    >
      <PhoneCall className="h-5 w-5 text-green-700" aria-hidden="true" />
      {label}
    </button>
  );
}
