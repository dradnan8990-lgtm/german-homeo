'use client';

import { siteConfig } from '@/lib/site-config';
import { waHref, telHref, phoneLabel, hasVerifiedPhone, hasVerifiedWhatsapp } from '@/lib/clinic';
import { track } from '@/lib/track';
import { openBooking } from '@/components/booking/openBooking';
import { ChevronLeft, Video, MessageCircle, CalendarCheck, Phone } from 'lucide-react';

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

      {/* Phone bottom bar: three clear, equal-height buttons */}
      <nav
        aria-label="Contact the clinic"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white/95 px-3 pt-2 shadow-[0_-6px_20px_rgba(15,23,42,0.10)] backdrop-blur pb-[max(0.5rem,env(safe-area-inset-bottom))] lg:hidden"
      >
        <div className="mx-auto grid max-w-xl grid-cols-[1fr_1fr_1.35fr] gap-2 max-[359px]:gap-1.5 max-[359px]:[&>*]:text-[13px]">
          {hasVerifiedPhone() && (
            <a
              href={telHref()}
              onClick={() => track('phone_click', { placement: 'mobile_bar' })}
              aria-label={`Call the clinic on ${phoneLabel()}`}
              className="flex h-12 items-center justify-center gap-1.5 rounded-xl border border-gray-300 bg-white text-sm font-semibold text-gray-900 transition-colors active:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 focus-visible:ring-offset-2"
            >
              <Phone className="h-4 w-4" aria-hidden="true" /> Call
            </a>
          )}
          {hasVerifiedWhatsapp() && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track('whatsapp_click', { placement: 'mobile_bar' })}
              className="flex h-12 items-center justify-center gap-1.5 rounded-xl bg-green-700 text-sm font-semibold text-white transition-colors active:bg-green-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700 focus-visible:ring-offset-2"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
            </a>
          )}
          <button
            type="button"
            onClick={() => openBooking({ from: 'mobile_bar' })}
            className="col-start-3 flex h-12 items-center justify-center gap-1.5 rounded-xl bg-gray-900 text-sm font-semibold text-white shadow-sm transition-colors active:bg-gray-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 focus-visible:ring-offset-2"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" /> Book visit
          </button>
        </div>
      </nav>
    </>
  );
}
