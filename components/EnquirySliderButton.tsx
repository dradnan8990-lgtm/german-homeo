'use client';

import { ArrowRight, Video } from 'lucide-react';

export function EnquirySliderButton() {
  function handleClick() {
    window.dispatchEvent(new CustomEvent('open-enquiry-slider'));
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="group flex items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3.5 font-bold text-white shadow-lg shadow-green-950/20 transition-all hover:bg-green-500 hover:shadow-green-900/40 hover:shadow-xl"
    >
      <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-white/15">
        <span className="absolute inset-0 rounded-full bg-green-300/40 animate-[onlinePulse_2s_ease-out_infinite]" />
        <Video className="relative h-4 w-4" />
      </span>
      <span className="flex flex-col items-start leading-tight">
        <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-green-100">
          <span className="h-1.5 w-1.5 rounded-full bg-lime-300" />
          Online Consultation
        </span>
        <span className="text-sm">Enquire Now</span>
      </span>
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
    </button>
  );
}
