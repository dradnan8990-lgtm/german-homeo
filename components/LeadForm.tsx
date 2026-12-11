'use client';

import { CalendarCheck, MessageCircle, Phone } from 'lucide-react';
import { telHref, waHref, hasVerifiedPhone, hasVerifiedWhatsapp } from '@/lib/clinic';
import { siteConfig } from '@/lib/site-config';
import { track } from '@/lib/track';
import BookButton from '@/components/booking/BookButton';

interface LeadFormProps {
  title?: string;
  subtitle?: string;
  compact?: boolean;
  /** Pre-selects the topic in the booking form, e.g. the condition of the page */
  defaultProblem?: string;
}

/**
 * Booking card shown inside pages. Every form on the site opens the same booking dialog
 * (components/booking/BookingDialog.tsx), so there is only one form to fill in.
 */
export default function LeadForm({
  title = 'Book a Homeopathy Consultation',
  subtitle = 'Tap a button. It takes 20 seconds, no long forms.',
  compact = false,
  defaultProblem = '',
}: LeadFormProps) {
  return (
    <div className={`${compact ? 'p-4' : 'p-6 sm:p-8'} bg-white border border-gray-200 rounded-xl shadow-sm`}>
      {!compact && title && (
        <>
          <h3 className="font-bold text-gray-900 text-xl mb-1">{title}</h3>
          {subtitle && <p className="text-gray-500 text-sm mb-5">{subtitle}</p>}
        </>
      )}
      <div className="space-y-2.5">
        <BookButton
          concern={defaultProblem}
          from="page_card"
          className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-gray-900 px-4 font-semibold text-white hover:bg-gray-800 transition-colors"
        >
          <CalendarCheck className="h-5 w-5" aria-hidden="true" /> Book a consultation
        </BookButton>
        <div className="grid grid-cols-2 gap-2.5">
          {hasVerifiedWhatsapp() && (
            <a
              href={waHref(siteConfig.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track('whatsapp_click', { placement: 'page_card' })}
              className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-green-700 px-3 font-semibold text-white hover:bg-green-800 transition-colors"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" /> WhatsApp
            </a>
          )}
          {hasVerifiedPhone() && (
            <a
              href={telHref()}
              onClick={() => track('phone_click', { placement: 'page_card' })}
              className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border-2 border-gray-900 px-3 font-semibold text-gray-900 hover:bg-gray-900 hover:text-white transition-colors"
            >
              <Phone className="h-5 w-5" aria-hidden="true" /> Call now
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
