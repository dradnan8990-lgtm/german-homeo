'use client';

import { siteConfig } from '@/lib/site-config';
import { waHref } from '@/lib/clinic';
import { track } from '@/lib/track';
import { openBooking } from '@/components/booking/openBooking';
import { ChevronLeft, Video, MessageCircle, CalendarCheck } from 'lucide-react';

/**
 * Always-visible booking triggers: the right-edge "Ask the Clinic" tab (desktop) and the
 * bottom booking bar (phones). Both open the one booking dialog (components/booking/BookingDialog.tsx).
 */
export default function EnquirySlider() {
  const whatsappUrl = waHref(siteConfig.whatsappMessage);

  return (
    <>
      {/* Sticky right-edge tab */}
      <button
        type="button"
        onClick={() => openBooking({ from: 'side_tab' })}
        aria-label="Book a homeopathy consultation"
        className="fixed right-0 top-[18%] z-40 hidden origin-bottom-right animate-[ctaFloat_4s_ease-in-out_infinite] group lg:block"
      >
        <span className="flex max-w-[calc(100vw-1rem)] items-center gap-2 rounded-l-2xl border border-green-400/40 bg-gradient-to-br from-green-700 to-green-600 py-3 pl-3 pr-2 text-left shadow-xl shadow-green-950/30 transition-all duration-200 group-hover:pr-4 group-hover:shadow-2xl group-hover:shadow-green-900/50">
          <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15">
            <span className="absolute inset-0 rounded-full bg-green-300/40 animate-[onlinePulse_2s_ease-out_infinite]" />
            <Video className="relative h-4 w-4 text-white" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.14em] text-green-100">
              <span className="h-1.5 w-1.5 rounded-full bg-lime-300 shadow-[0_0_8px_rgba(190,242,100,0.9)]" />
              Enquiry
            </span>
            <span className="mt-0.5 whitespace-nowrap text-xs font-bold text-white">Ask the Clinic</span>
          </span>
          <ChevronLeft className="h-4 w-4 shrink-0 text-green-100 transition-transform duration-200 group-hover:-translate-x-1 group-hover:text-white" />
        </span>
      </button>

      {/* Phone bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-green-900/10 bg-white/95 px-3 py-2.5 shadow-[0_-8px_24px_rgba(15,23,42,0.14)] backdrop-blur lg:hidden pb-[env(safe-area-inset-bottom)]">
        <div className="mx-auto flex max-w-xl items-center gap-2">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-green-700">
              <span className="inline-flex h-2 w-2 rounded-full bg-green-600" aria-hidden="true" />
              Prayagraj clinic
            </div>
            <p className="truncate text-xs font-semibold text-gray-900">Book a visit with Dr Adnan Ahmad</p>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('whatsapp_click', { placement: 'mobile_bar' })}
            aria-label="Chat with the clinic on WhatsApp"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-700 transition-colors hover:bg-green-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => openBooking({ from: 'mobile_bar' })}
            className="flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-green-700 px-3 text-xs font-bold text-white shadow-sm transition-colors hover:bg-green-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            Book a visit
          </button>
        </div>
      </div>
    </>
  );
}
