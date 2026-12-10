'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { X, CalendarCheck, PhoneCall, MessageCircle, Phone } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';
import { telHref, waHref, hasVerifiedPhone, hasVerifiedWhatsapp } from '@/lib/clinic';
import { useLocale } from '@/lib/i18n/client';
import LeadForm from '@/components/LeadForm';
import { buttonVariants } from '@/components/ds/Button';
import { cn } from '@/lib/utils';

/**
 * 1) The callback panel (a modal dialog that slides in). Any button can open it with
 *    window.dispatchEvent(new CustomEvent('open-enquiry-slider')).
 * 2) The compact mobile booking bar (56px). It hides while a text field is focused, so it never
 *    covers what the visitor is typing, and while the panel is open.
 */
export default function EnquirySlider() {
  const { t, locale, pathname } = useLocale();
  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const showWa = hasVerifiedWhatsapp();
  const showCall = hasVerifiedPhone();
  const bookHref = locale === 'hi' ? '/consultation?lang=hi' : '/consultation';

  function openPanel() {
    lastFocusedRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setOpen(true);
  }

  function closePanel() {
    setOpen(false);
    requestAnimationFrame(() => {
      lastFocusedRef.current?.focus();
      lastFocusedRef.current = null;
    });
  }

  useEffect(() => {
    const onOpen = () => openPanel();
    window.addEventListener('open-enquiry-slider', onOpen);
    return () => window.removeEventListener('open-enquiry-slider', onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closePanel();
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const frame = requestAnimationFrame(() => panelRef.current?.querySelector<HTMLElement>('input')?.focus());
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
      cancelAnimationFrame(frame);
    };
  }, [open]);

  // Hide the bar while the on-screen keyboard is likely open.
  useEffect(() => {
    const isField = (el: EventTarget | null) => el instanceof HTMLElement && el.matches('input:not([type=checkbox]):not([type=radio]), textarea, select');
    const onIn = (e: FocusEvent) => isField(e.target) && setTyping(true);
    const onOut = (e: FocusEvent) => isField(e.target) && setTyping(false);
    document.addEventListener('focusin', onIn);
    document.addEventListener('focusout', onOut);
    return () => {
      document.removeEventListener('focusin', onIn);
      document.removeEventListener('focusout', onOut);
    };
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  function handlePanelKeyDown(e: React.KeyboardEvent<HTMLElement>) {
    if (e.key !== 'Tab' || !panelRef.current) return;
    const focusable = Array.from(panelRef.current.querySelectorAll<HTMLElement>('button, input, select, textarea, a[href], [tabindex]:not([tabindex="-1"])')).filter(
      (el) => !el.hasAttribute('disabled') && el.offsetParent !== null,
    );
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  const hideBar = typing || open || pathname.startsWith('/consultation');

  return (
    <>
      {/* Compact mobile booking bar */}
      <nav
        aria-label={t.sticky.label}
        className={cn(
          'fixed inset-x-0 bottom-0 z-40 border-t border-navy-100 bg-white/95 px-3 pt-2 shadow-bar backdrop-blur pb-safe transition-transform duration-200 lg:hidden',
          hideBar && 'pointer-events-none translate-y-full',
        )}
        aria-hidden={hideBar || undefined}
      >
        <div className="mx-auto flex max-w-xl items-center gap-2">
          <Link href={bookHref} tabIndex={hideBar ? -1 : undefined} className={cn(buttonVariants({ variant: 'primary', size: 'sm' }), 'flex-1')}>
            <CalendarCheck aria-hidden="true" /> {t.cta.bookShort}
          </Link>
          <button type="button" tabIndex={hideBar ? -1 : undefined} onClick={openPanel} className={cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'flex-1')}>
            <PhoneCall aria-hidden="true" /> {t.cta.callbackShort}
          </button>
          {showWa && (
            <a href={waHref(siteConfig.whatsappMessage)} target="_blank" rel="noopener noreferrer" tabIndex={hideBar ? -1 : undefined} aria-label={t.cta.whatsapp} className={buttonVariants({ variant: 'whatsapp', size: 'icon' })}>
              <MessageCircle aria-hidden="true" />
            </a>
          )}
          {showCall && (
            <a href={telHref()} tabIndex={hideBar ? -1 : undefined} aria-label={t.cta.call} className={buttonVariants({ variant: 'secondary', size: 'icon' })}>
              <Phone aria-hidden="true" />
            </a>
          )}
        </div>
      </nav>

      {/* Overlay */}
      <div aria-hidden="true" onClick={closePanel} className={cn('fixed inset-0 z-50 bg-navy-950/50 transition-opacity duration-200', open ? 'opacity-100' : 'pointer-events-none opacity-0')} />

      {/* Callback panel */}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-title"
        aria-describedby="enquiry-subtitle"
        hidden={!open}
        onKeyDown={handlePanelKeyDown}
        className={cn('fixed inset-y-0 right-0 z-50 w-full max-w-md flex-col bg-white shadow-2xl', open ? 'flex' : 'hidden')}
      >
        <div className="flex items-start justify-between gap-4 border-b border-navy-100 px-6 py-5">
          <div>
            <h2 id="enquiry-title" className="text-xl font-bold text-navy-950">{t.cta.callback}</h2>
            <p id="enquiry-subtitle" className="mt-1 text-sm text-navy-600">{t.home.options.callback.body}</p>
          </div>
          <button type="button" onClick={closePanel} aria-label={locale === 'hi' ? 'बंद करें' : 'Close'} className={buttonVariants({ variant: 'ghost', size: 'icon' })}>
            <X aria-hidden="true" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {open && <LeadForm compact idPrefix="es" placement="enquiry_slider" />}
        </div>
      </div>
    </>
  );
}
