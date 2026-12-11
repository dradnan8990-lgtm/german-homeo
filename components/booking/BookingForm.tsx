'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { MessageCircle, Phone, CircleCheck as CheckCircle, Loader as Loader2, ArrowRight } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';
import { telHref, waHref, phoneLabel, hasVerifiedPhone, hasVerifiedWhatsapp } from '@/lib/clinic';
import { getAttribution } from '@/lib/attribution';
import { track } from '@/lib/track';

/** One-tap topics. The visitor taps instead of typing. */
const TOPICS = ['Hair', 'Skin', 'Stomach', 'Joints', 'Child health', 'Other'];

type Errors = Partial<Record<'name' | 'phone' | 'consent', string>>;

/** Turn what the visitor typed into a phone number the clinic can dial. Indian 10-digit numbers get +91. */
export function normalisePhone(raw: string): string | null {
  const trimmed = raw.trim();
  const digits = trimmed.replace(/\D/g, '');
  if (trimmed.startsWith('+')) return digits.length >= 8 && digits.length <= 15 ? `+${digits}` : null;
  if (digits.length === 10 && /^[6-9]/.test(digits)) return `+91${digits}`;
  if (digits.length === 12 && digits.startsWith('91') && /^[6-9]/.test(digits.slice(2))) return `+${digits}`;
  if (digits.length === 11 && digits.startsWith('0') && /^[6-9]/.test(digits.slice(1))) return `+91${digits.slice(1)}`;
  return null;
}

/**
 * THE booking form. Used only inside the booking dialog, so every form on the site is the same.
 * WhatsApp and Call sit at the top for people who would rather not fill anything in.
 * Fields: name, mobile, an optional one-tap topic, and the consent tick the law requires.
 * No medical history is asked for. A hidden honeypot field stops simple spam bots.
 */
export default function BookingForm({ initialConcern = '', from = '', onDone, quickClassName = '' }: { initialConcern?: string; from?: string; onDone?: () => void; quickClassName?: string }) {
  const pathname = usePathname();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState(initialConcern);
  const [consent, setConsent] = useState(false);
  const [trap, setTrap] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);

  useEffect(() => setTopic(initialConcern), [initialConcern]);

  const waText = `Namaste Dr Adnan Ahmad ji, I want to book a homeopathy consultation${topic ? ` (${topic})` : ''}.`;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: Errors = {};
    const cleanName = name.trim();
    const cleanPhone = normalisePhone(phone);
    if (cleanName.length < 2) next.name = 'Please enter your name.';
    if (!cleanPhone) next.phone = 'Please enter a valid mobile number, for example 98765 43210.';
    if (!consent) next.consent = 'Please tick this box so the clinic can contact you.';
    setErrors(next);
    if (next.name) return nameRef.current?.focus();
    if (next.phone) return phoneRef.current?.focus();
    if (next.consent) return consentRef.current?.focus();

    setState('loading');
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          phone: cleanPhone,
          problem: topic,
          website: trap,
          ...getAttribution(),
          consent: true,
          source: document.referrer || 'direct',
          page_url: pathname,
          lead_type: 'booking_dialog',
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      track('lead_form_submit', { form: 'booking_dialog', placement: from || 'unknown' });
      setState('success');
    } catch {
      setState('error');
    }
  }

  if (state === 'success') {
    return (
      <div className="text-center py-2" role="status">
        <CheckCircle className="h-14 w-14 text-green-600 mx-auto mb-3" aria-hidden="true" />
        <p className="font-bold text-gray-900 text-xl mb-1">Request received</p>
        <p className="text-gray-600 text-sm mb-5">The clinic will call you soon to fix your consultation time.</p>
        {hasVerifiedWhatsapp() && (
          <a
            href={waHref(waText)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('whatsapp_click', { placement: 'booking_success' })}
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-4 font-semibold text-white hover:bg-green-800"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" /> Want it faster? WhatsApp us now
          </a>
        )}
        {onDone && (
          <button type="button" onClick={onDone} className="mt-3 min-h-[44px] text-sm font-medium text-gray-600 underline underline-offset-2 hover:text-gray-900">
            Close
          </button>
        )}
      </div>
    );
  }

  const input = (bad?: string) =>
    `w-full min-h-[46px] px-4 border rounded-xl text-base text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent ${bad ? 'border-red-400 bg-red-50/40' : 'border-gray-300 bg-white'}`;

  return (
    <div>
      {/* Fastest options first: no typing at all */}
      {(hasVerifiedWhatsapp() || hasVerifiedPhone()) && (
        <div className={quickClassName}>
          <div className="grid grid-cols-2 gap-2.5">
            {hasVerifiedWhatsapp() && (
              <a
                href={waHref(waText)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track('whatsapp_click', { placement: 'booking_dialog' })}
                className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-green-700 px-3 font-semibold text-white shadow-sm hover:bg-green-800 transition-colors"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" /> WhatsApp
              </a>
            )}
            {hasVerifiedPhone() && (
              <a
                href={telHref()}
                onClick={() => track('phone_click', { placement: 'booking_dialog' })}
                className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border-2 border-gray-900 px-3 font-semibold text-gray-900 hover:bg-gray-900 hover:text-white transition-colors"
                aria-label={`Call the clinic on ${phoneLabel()}`}
              >
                <Phone className="h-5 w-5" aria-hidden="true" /> Call now
              </a>
            )}
          </div>
          <div className="my-3 [@media(max-height:720px)]:my-2 flex items-center gap-3 text-xs font-medium uppercase tracking-wide text-gray-500">
            <span className="h-px flex-1 bg-gray-200" /> or we call you <span className="h-px flex-1 bg-gray-200" />
          </div>
        </div>
      )}

      <form onSubmit={submit} noValidate className="space-y-2.5">
        <div className="grid gap-2.5 sm:grid-cols-2">
        <div>
          <label htmlFor="bk-name" className="block text-sm font-medium text-gray-800 mb-1">Your name</label>
          <input
            ref={nameRef}
            id="bk-name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'bk-name-err' : undefined}
            className={input(errors.name)}
          />
          {errors.name && <p id="bk-name-err" className="mt-1 text-sm text-red-700">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="bk-phone" className="block text-sm font-medium text-gray-800 mb-1">Mobile number</label>
          <input
            ref={phoneRef}
            id="bk-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="98765 43210"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? 'bk-phone-err' : 'bk-phone-hint'}
            className={input(errors.phone)}
          />
          {errors.phone ? (
            <p id="bk-phone-err" className="mt-1 text-sm text-red-700">{errors.phone}</p>
          ) : (
            <p id="bk-phone-hint" className="mt-1 text-xs text-gray-500 max-md:[@media(max-height:720px)]:hidden">Outside India? Start with +</p>
          )}
        </div>
        </div>
        <fieldset>
          <legend className="block text-sm font-medium text-gray-800 mb-1">What is it about? <span className="font-normal text-gray-500">(optional)</span></legend>
          <div className="flex flex-wrap gap-1.5">
            {(initialConcern && !TOPICS.includes(initialConcern) ? [initialConcern, ...TOPICS] : TOPICS).map((t) => {
              const on = topic === t;
              return (
                <button
                  key={t}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setTopic(on ? '' : t)}
                  className={`min-h-[36px] rounded-full border px-3 text-sm font-medium transition-colors ${on ? 'border-green-700 bg-green-700 text-white' : 'border-gray-300 bg-white text-gray-700 hover:border-green-500'}`}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Honeypot: hidden from people, filled only by bots */}
        <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
          <label htmlFor="bk-website">Website</label>
          <input id="bk-website" type="text" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
        </div>

        <div>
          <label htmlFor="bk-consent" className="flex items-start gap-2.5 text-xs text-gray-600 cursor-pointer">
            <input
              ref={consentRef}
              id="bk-consent"
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              aria-invalid={!!errors.consent}
              aria-describedby={errors.consent ? 'bk-consent-err' : undefined}
              className="mt-0.5 h-5 w-5 shrink-0 rounded text-green-600 focus:ring-green-500"
            />
            <span>
              The clinic may call or WhatsApp me about this booking. Please do not share medical details here.{' '}
              <Link href="/privacy-policy" className="underline">Privacy policy</Link>
            </span>
          </label>
          {errors.consent && <p id="bk-consent-err" className="mt-1 text-sm text-red-700">{errors.consent}</p>}
        </div>

        {state === 'error' && (
          <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800">
            Sorry, that did not send. Please use WhatsApp or call {siteConfig.phone}.
          </p>
        )}

        <button
          type="submit"
          disabled={state === 'loading'}
          className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-gray-900 px-4 text-base font-semibold text-white hover:bg-gray-800 transition-colors disabled:opacity-60"
        >
          {state === 'loading' ? (
            <><Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> Sending…</>
          ) : (
            <>Book my consultation <ArrowRight className="h-5 w-5" aria-hidden="true" /></>
          )}
        </button>
        <p className="text-center text-xs text-gray-500 max-md:[@media(max-height:720px)]:hidden">Free to request. We keep your details private.</p>
      </form>
    </div>
  );
}
