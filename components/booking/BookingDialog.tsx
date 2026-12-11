'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { X, ShieldCheck, Clock, MessageCircle, Phone, CircleCheck as Check } from 'lucide-react';
import BookingForm from '@/components/booking/BookingForm';
import { OPEN_BOOKING, type BookingDetail } from '@/components/booking/openBooking';
import { telHref, waHref, phoneLabel, hasVerifiedPhone, hasVerifiedWhatsapp } from '@/lib/clinic';
import { track } from '@/lib/track';

/**
 * The one booking popup for the whole site. Mounted once in app/layout.tsx.
 * Opens on the 'open-booking' event (openBooking()) and on the older 'open-enquiry-slider' event.
 * Desktop: a wide two-column dialog (doctor + WhatsApp/Call on the left, the short form on the right).
 * Phones: a compact sheet from the bottom, full width.
 * Accessible: role="dialog", focus moves in and is kept inside, Esc closes, focus returns to the button.
 */
export default function BookingDialog() {
  const [open, setOpen] = useState(false);
  const [detail, setDetail] = useState<BookingDetail>({});
  const [formKey, setFormKey] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  // Visible area above the phone keyboard (visualViewport). The popup is sized to it, so it moves up when the keyboard opens.
  const [vv, setVv] = useState<{ h: number; top: number } | null>(null);

  const close = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => lastFocus.current?.focus());
  }, []);

  useEffect(() => {
    function onOpen(e: Event) {
      lastFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setDetail((e as CustomEvent<BookingDetail>).detail ?? {});
      setFormKey((k) => k + 1);
      setOpen(true);
    }
    window.addEventListener(OPEN_BOOKING, onOpen);
    window.addEventListener('open-enquiry-slider', onOpen);
    return () => {
      window.removeEventListener(OPEN_BOOKING, onOpen);
      window.removeEventListener('open-enquiry-slider', onOpen);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    // Phones: do not pop the keyboard open straight away, so WhatsApp / Call stay in view. Desktop: start in the name field.
    const touch = window.matchMedia('(pointer: coarse)').matches;
    const frame = requestAnimationFrame(() => {
      const target = touch ? panelRef.current : panelRef.current?.querySelector<HTMLElement>('#bk-name');
      target?.focus({ preventScroll: true });
    });
    const view = window.visualViewport;
    const syncViewport = () => {
      if (!view) return;
      setVv({ h: view.height, top: view.offsetTop });
      // Keyboard opened or changed size: keep the field being typed in on screen
      const active = document.activeElement as HTMLElement | null;
      if (active && panelRef.current?.contains(active) && active.matches('input, textarea, select')) {
        requestAnimationFrame(() => active.scrollIntoView({ block: 'center' }));
      }
    };
    syncViewport();
    view?.addEventListener('resize', syncViewport);
    view?.addEventListener('scroll', syncViewport);
    // When a field gets focus, keep it in sight once the keyboard has opened
    let focusTimer = 0;
    function onFocusIn(e: FocusEvent) {
      const el = e.target as HTMLElement;
      if (!el.matches('input, textarea, select')) return;
      window.clearTimeout(focusTimer);
      focusTimer = window.setTimeout(() => el.scrollIntoView({ block: 'center', behavior: 'smooth' }), 320);
    }
    const panel = panelRef.current;
    panel?.addEventListener('focusin', onFocusIn);
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') close();
      if (e.key !== 'Tab' || !panelRef.current) return;
      const items = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([tabindex="-1"]), [tabindex]:not([tabindex="-1"])'),
      ).filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    document.addEventListener('keydown', onKey);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(focusTimer);
      view?.removeEventListener('resize', syncViewport);
      view?.removeEventListener('scroll', syncViewport);
      panel?.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, close]);

  if (!open) return null;

  const waText = `Namaste Dr Adnan Ahmad ji, I want to book a homeopathy consultation${detail.concern ? ` (${detail.concern})` : ''}.`;

  return (
    <div
      className="fixed inset-x-0 top-0 bottom-0 z-[60] flex items-end justify-center sm:items-center sm:p-6"
      style={vv ? { top: vv.top, height: vv.h, bottom: 'auto' } : undefined}
    >
      <div className="absolute inset-0 bg-gray-950/60 backdrop-blur-sm animate-[bkFade_.2s_ease-out]" onClick={close} aria-hidden="true" />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="bk-title"
        aria-describedby="bk-sub"
        tabIndex={-1}
        className="relative grid w-full max-h-[calc(100%-0.75rem)] outline-none sm:max-h-full overflow-y-auto overscroll-contain rounded-t-3xl bg-white shadow-2xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:max-w-xl sm:rounded-3xl md:max-w-4xl md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:overflow-hidden animate-[bkUp_.25s_ease-out] motion-reduce:animate-none"
      >
        <button
          type="button"
          onClick={close}
          aria-label="Close booking form"
          className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:bg-gray-100 md:text-gray-700 md:hover:bg-gray-200 md:focus-visible:ring-gray-900"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Left / top: who you are booking with */}
        <div className="relative bg-gradient-to-br from-gray-900 via-gray-900 to-green-900 px-5 pb-4 pt-4 text-white md:flex md:flex-col md:px-8 md:py-9 md:[@media(max-height:700px)]:py-6">
          <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-white/25 sm:hidden [@media(max-height:720px)]:mb-2" aria-hidden="true" />
          <div className="flex items-center gap-3 pr-10 md:flex-col md:items-start md:gap-4 md:pr-0">
            <Image
              src="/images/dr-adnan-ahmad-headshot.jpg"
              alt=""
              width={96}
              height={96}
              className="h-12 w-12 shrink-0 rounded-full object-cover ring-2 ring-white/30 md:h-20 md:w-20 md:[@media(max-height:700px)]:h-14 md:[@media(max-height:700px)]:w-14"
            />
            <div>
              <h2 id="bk-title" className="text-lg font-bold leading-tight md:text-2xl">Book a Homeopathy Consultation</h2>
              <p id="bk-sub" className="mt-0.5 text-sm text-green-100 md:mt-1.5 max-md:[@media(max-height:720px)]:text-xs">
                Dr Adnan Ahmad · German Homoeopathic Clinic, Prayagraj
              </p>
            </div>
          </div>

          <ul className="mt-6 hidden space-y-2.5 text-sm text-green-50 md:block md:[@media(max-height:700px)]:hidden">
            {['Online or at the clinic', 'Bring your reports, the doctor checks them', 'Simple, honest advice'].map((t) => (
              <li key={t} className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-300" aria-hidden="true" /> {t}
              </li>
            ))}
          </ul>

          {/* Desktop: WhatsApp and Call live here, so the form side stays short */}
          {(hasVerifiedWhatsapp() || hasVerifiedPhone()) && (
            <div className="mt-auto hidden space-y-2.5 pt-8 md:block md:[@media(max-height:700px)]:pt-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-green-200">Fastest: no form</p>
              {hasVerifiedWhatsapp() && (
                <a
                  href={waHref(waText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track('whatsapp_click', { placement: 'booking_dialog' })}
                  className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-green-700 px-4 font-semibold text-white hover:bg-green-800 transition-colors"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" /> Chat on WhatsApp
                </a>
              )}
              {hasVerifiedPhone() && (
                <a
                  href={telHref()}
                  onClick={() => track('phone_click', { placement: 'booking_dialog' })}
                  className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/40 px-4 font-semibold text-white hover:bg-white hover:text-gray-900 transition-colors"
                >
                  <Phone className="h-5 w-5" aria-hidden="true" /> Call {phoneLabel()}
                </a>
              )}
            </div>
          )}

          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-green-100 md:mt-5 max-md:[@media(max-height:720px)]:hidden">
            <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" aria-hidden="true" /> Takes 20 seconds</span>
            <span className="inline-flex items-center gap-1"><ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" /> Private and secure</span>
          </div>
        </div>

        {/* Right / bottom: the short form */}
        <div className="px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 md:flex md:flex-col md:justify-center md:px-8 md:py-8 md:[@media(max-height:700px)]:py-6">
          <p className="mb-3 hidden text-lg font-bold text-gray-900 md:block">Leave your number, we call you</p>
          <BookingForm key={formKey} initialConcern={detail.concern ?? ''} from={detail.from} onDone={close} quickClassName="md:hidden" />
        </div>
      </div>
    </div>
  );
}
