'use client';

import Changed from '@/components/Changed';
import { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { siteConfig } from '@/lib/site-config';
import { telHref, waHref } from '@/lib/clinic';
import ConsentCheckbox from '@/components/ConsentCheckbox';
import { getAttribution } from '@/lib/attribution';
import { track } from '@/lib/track';
import { Send, CircleCheck as CheckCircle, Loader as Loader2, X, ChevronLeft, Video, MessageCircle, CalendarCheck } from 'lucide-react';

export default function EnquirySlider() {
  const pathname = usePathname();
  const whatsappUrl = waHref(siteConfig.whatsappMessage);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', problem: '' });
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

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
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape' && open) closePanel();
    }
    function onOpen() {
      openPanel();
    }
    window.addEventListener('keydown', onKey);
    window.addEventListener('open-enquiry-slider', onOpen);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('open-enquiry-slider', onOpen);
    };
  }, [open]);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;

    if (!open) {
      panel.setAttribute('inert', '');
      return;
    }

    panel.removeAttribute('inert');
    const frame = window.requestAnimationFrame(() => {
      panel.querySelector<HTMLElement>('[data-enquiry-close]')?.focus();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [open]);

  function handlePanelKeyDown(e: React.KeyboardEvent<HTMLElement>) {
    if (e.key !== 'Tab' || !panelRef.current) return;
    const focusable = Array.from(
      panelRef.current.querySelectorAll<HTMLElement>('button, input, textarea, a, [tabindex]:not([tabindex="-1"])'),
    ).filter((element) => !element.hasAttribute('disabled'));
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

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          ...getAttribution(),
          consent,
          source: document.referrer || 'direct',
          page_url: pathname,
          lead_type: 'form',
        }),
      });

      if (res.ok) {
        track('lead_form_submit', { form: 'enquiry_slider' });
        setSuccess(true);
      } else {
        setError('Kuch problem hui. Please call karein ya WhatsApp karein.');
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  function resetForm() {
    setForm({ name: '', phone: '', problem: '' });
    setSuccess(false);
    setError('');
    closePanel();
  }

  return (
    <>
      {/* Sticky right-edge tab */}
      <button
        type="button"
        ref={triggerRef}
        onClick={openPanel}
        aria-label="Open online consultation enquiry form"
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

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-green-900/10 bg-white/95 px-3 py-2.5 shadow-[0_-8px_24px_rgba(15,23,42,0.14)] backdrop-blur lg:hidden pb-[env(safe-area-inset-bottom)]">
        <div className="mx-auto flex max-w-xl items-center gap-2">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-green-700">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-600" />
              </span>
              Online now
            </div>
            <p className="truncate text-xs font-semibold text-gray-900">Ask about appointment availability</p>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Start WhatsApp consultation"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-700 transition-colors hover:bg-green-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={openPanel}
            className="flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-green-700 px-3 text-xs font-bold text-white shadow-sm transition-colors hover:bg-green-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            Enquire Now
          </button>
        </div>
      </div>

      {/* Overlay */}
      <div
        aria-hidden="true"
        onClick={closePanel}
        className={`fixed inset-0 z-40 bg-gray-900/50 backdrop-blur-sm transition-opacity duration-300 ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      {/* Slide-in panel */}
      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-title"
        aria-describedby="enquiry-subtitle"
        aria-hidden={!open}
        onKeyDown={handlePanelKeyDown}
        className={`fixed top-0 right-0 z-50 h-full w-full max-w-md bg-white shadow-2xl transition-transform duration-300 ease-out ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between bg-gradient-to-r from-green-700 to-green-600 px-6 py-4">
            <div>
              <h3 id="enquiry-title" className="font-bold text-white text-lg">Consultation Enquiry</h3>
              <p id="enquiry-subtitle" className="text-green-100 text-xs mt-0.5">Dr Adnan Ahmad jald contact karenge</p>
            </div>
            <button
              type="button"
              data-enquiry-close
              onClick={closePanel}
              aria-label="Close enquiry form"
              className="flex h-9 w-9 items-center justify-center rounded-full text-white transition-colors hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {success ? (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <CheckCircle className="h-16 w-16 text-green-600 mb-4" />
                <h4 className="font-bold text-gray-900 text-xl mb-2">Your Request Was Sent</h4>
                <p role="status" className="text-gray-600 text-sm mb-6">
                  Dr Adnan Ahmad or the clinic team will contact you soon. For urgent help, please call the clinic.
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-lg bg-green-600 px-5 py-2.5 font-semibold text-sm text-white transition-colors hover:bg-green-700"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="es-name" className="block text-xs font-medium text-gray-700 mb-1">
                    Your Name *
                  </label>
                  <input
                    id="es-name"
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-transparent focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
                <div>
                  <label htmlFor="es-phone" className="block text-xs font-medium text-gray-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    id="es-phone"
                    type="tel"
                    required
                    placeholder="+91 XXXXXXXXXX"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-transparent focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
                <div>
                  <label htmlFor="es-problem" className="block text-xs font-medium text-gray-700 mb-1">
                    What health concern can we help with?
                  </label>
                  <textarea
                    id="es-problem"
                    rows={4}
                    placeholder="Tell us briefly about your symptoms..."
                    value={form.problem}
                    onChange={(e) => setForm({ ...form, problem: e.target.value })}
                    className="w-full resize-none rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-transparent focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
                {error && <p role="alert" className="text-red-500 text-xs">{error}</p>}
                <Changed label="New: consent checkbox"><ConsentCheckbox id="consent-slider" checked={consent} onChange={setConsent} /></Changed>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-3 font-semibold text-sm text-white transition-all hover:bg-green-700 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Consultation Request
                    </>
                  )}
                </button>
                <p className="text-xs text-gray-400 text-center">
                  Your information will be kept private.
                </p>
              </form>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
