'use client';

import { useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Send, MessageCircle, Phone } from 'lucide-react';
import ConsentCheckbox from '@/components/ConsentCheckbox';
import { getAttribution } from '@/lib/attribution';
import { track } from '@/lib/track';
import { useLocale } from '@/lib/i18n/client';
import { getDictionary } from '@/lib/i18n';
import { DEFAULT_COUNTRY, validatePhone, toE164, type Country } from '@/lib/intl';
import { TextField } from '@/components/ds/Field';
import { PhoneField } from '@/components/ds/PhoneField';
import { Button } from '@/components/ds/Button';
import { FormStatusMessage, Spinner, useLeadSubmit } from '@/components/ds/FormStatus';
import { cn } from '@/lib/utils';

interface LeadFormProps {
  title?: string;
  subtitle?: string;
  /** Inside the slide-in panel: no card chrome, no heading. */
  compact?: boolean;
  /** Condition or service this enquiry is about (sent as attribution, not shown as a field). */
  defaultProblem?: string;
  /** Clinic location the visitor picked or is viewing: 'mundera' | 'kareli'. */
  location?: string;
  idPrefix?: string;
  placement?: string;
  className?: string;
  /** Darker card for use on navy sections */
  tone?: 'light' | 'elevated';
  /** Force a language (pages that switch language with ?lang=hi instead of /hi). */
  lang?: 'en' | 'hi';
  /** Heading level of the form title, to keep the page outline in order. */
  titleAs?: 'h2' | 'h3';
}

type Method = 'whatsapp' | 'call';
type Errors = Partial<Record<'name' | 'phone' | 'consent', string>>;

/**
 * THE short enquiry form, used everywhere on the site (master brief Part 5):
 * name, mobile with country code, preferred contact method, optional short message.
 * Hidden: source, campaign, landing page, condition, location, referrer, date.
 * No medical history is collected here. A hidden honeypot field stops simple spam bots.
 */
export default function LeadForm({
  title,
  subtitle,
  compact = false,
  defaultProblem = '',
  location = '',
  idPrefix = 'lf',
  placement = 'body',
  className,
  tone = 'light',
  lang,
  titleAs: TitleTag = 'h3',
}: LeadFormProps) {
  const pathname = usePathname();
  const fromPath = useLocale();
  const locale = lang ?? fromPath.locale;
  const t = lang ? getDictionary(lang) : fromPath.t;
  const f = t.form;
  const [name, setName] = useState('');
  const [country, setCountry] = useState<Country>(DEFAULT_COUNTRY);
  const [phone, setPhone] = useState('');
  const [method, setMethod] = useState<Method>('whatsapp');
  const [note, setNote] = useState('');
  const [consent, setConsent] = useState(false);
  const [trap, setTrap] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [started, setStarted] = useState(false);
  const { state, submit, reset } = useLeadSubmit('/api/lead');
  const statusRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  function onFirstInput() {
    if (started) return;
    setStarted(true);
    track('lead_form_start', { form: placement });
  }

  function validate(): Errors {
    const e: Errors = {};
    if (!name.trim()) e.name = f.errors.nameRequired;
    const p = validatePhone(country, phone);
    if (p === 'required') e.phone = f.errors.phoneRequired;
    else if (p === 'length') e.phone = f.errors.phoneLength;
    if (!consent) e.consent = f.errors.consent;
    return e;
  }

  async function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      // Move focus to the first field with a problem (WCAG 3.3.1).
      const first = Object.keys(e)[0];
      formRef.current?.querySelector<HTMLElement>(`#${idPrefix}-${first}`)?.focus();
      return;
    }
    // Everything after the note is attribution, so the clinic sees it in the existing "problem" column.
    const summary = [
      note.trim(),
      `[Contact by: ${method === 'whatsapp' ? 'WhatsApp' : 'Phone call'}]`,
      defaultProblem ? `[Topic: ${defaultProblem}]` : '',
      location ? `[Clinic: ${location}]` : '',
      country.code !== 'IN' ? `[Country: ${country.name}]` : '',
    ].filter(Boolean).join(' ');
    const result = await submit({
      name: name.trim(),
      phone: toE164(country, phone),
      problem: summary,
      contact_method: method,
      topic: defaultProblem,
      clinic_location: location,
      website: trap,
      ...getAttribution(),
      consent,
      source: document.referrer || 'direct',
      page_url: pathname,
      lead_type: 'enquiry',
    });
    if (result === 'success') track('lead_form_submit', { form: placement, method, location: location || 'none' });
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  const titleId = `${idPrefix}-title`;
  const shell = cn(
    !compact && 'rounded-2xl border bg-white p-5 sm:p-7',
    !compact && (tone === 'elevated' ? 'border-white/10 shadow-2xl shadow-black/30' : 'border-navy-100 shadow-card'),
    className,
  );

  if (state === 'success') {
    return (
      <div className={shell}>
        <FormStatusMessage
          ref={statusRef}
          state="success"
          title={f.status.successTitle}
          body={`${method === 'whatsapp' ? f.sentWhatsapp : f.sentCall} ${f.status.successBody}`}
          action={
            <Button variant="outline" size="sm" onClick={() => { setName(''); setPhone(''); setNote(''); setConsent(false); reset(); }}>
              {f.status.sendAnother}
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <div className={shell}>
      {!compact && (title || subtitle) && (
        <div className="mb-5">
          {title && <TitleTag id={titleId} className="text-xl font-bold text-navy-950">{title}</TitleTag>}
          {subtitle && <p className="mt-1 text-sm leading-relaxed text-navy-600">{subtitle}</p>}
        </div>
      )}
      <form ref={formRef} onSubmit={handleSubmit} onInput={onFirstInput} noValidate aria-labelledby={!compact && title ? titleId : undefined} className="space-y-4">
        {Object.keys(errors).length > 1 && (
          <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-800">{f.errors.summary}</p>
        )}
        <TextField
          id={`${idPrefix}-name`}
          label={f.name}
          required
          requiredText={f.required}
          autoComplete="name"
          autoCapitalize="words"
          enterKeyHint="next"
          placeholder={f.namePlaceholder}
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={errors.name}
          maxLength={120}
        />
        <PhoneField
          id={`${idPrefix}-phone`}
          label={f.phone}
          countryLabel={f.countryCode}
          country={country}
          onCountryChange={setCountry}
          value={phone}
          onChange={setPhone}
          required
          requiredText={f.required}
          error={errors.phone}
          locale={locale}
        />

        <fieldset>
          <legend className="mb-1.5 text-sm font-semibold text-navy-900">{f.contactMethod}</legend>
          <div className="grid grid-cols-2 gap-2">
            {([
              { v: 'whatsapp' as const, label: f.viaWhatsapp, Icon: MessageCircle },
              { v: 'call' as const, label: f.viaCall, Icon: Phone },
            ]).map(({ v, label, Icon }) => (
              <label
                key={v}
                className={cn(
                  'flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 text-sm font-semibold transition-colors focus-within:ring-[3px] focus-within:ring-green-700/30',
                  method === v ? 'border-green-700 bg-green-50 text-green-900' : 'border-navy-200 bg-white text-navy-800 hover:border-navy-300',
                )}
              >
                <input type="radio" name={`${idPrefix}-method`} value={v} checked={method === v} onChange={() => setMethod(v)} className="sr-only" />
                <Icon aria-hidden="true" className="h-4 w-4" />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        <TextField
          id={`${idPrefix}-note`}
          label={f.note}
          hint={f.noteHint}
          enterKeyHint="send"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          maxLength={200}
        />

        {/* Honeypot: hidden from people and screen readers; bots that fill it are ignored by the server. */}
        <div aria-hidden="true" className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
          <label htmlFor={`${idPrefix}-website`}>Leave this empty</label>
          <input id={`${idPrefix}-website`} tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
        </div>

        <div>
          <ConsentCheckbox lang={locale} id={`${idPrefix}-consent`} checked={consent} onChange={setConsent} invalid={!!errors.consent} describedBy={errors.consent ? `${idPrefix}-consent-error` : undefined} />
          {errors.consent && <p id={`${idPrefix}-consent-error`} className="mt-1.5 text-sm font-medium text-red-700"><span className="sr-only">Error: </span>{errors.consent}</p>}
        </div>

        {(state === 'error' || state === 'unavailable') && (
          <FormStatusMessage
            ref={statusRef}
            state={state}
            title={state === 'error' ? f.status.errorTitle : f.status.unavailableTitle}
            body={state === 'error' ? f.status.errorBody : f.status.unavailableBody}
          />
        )}

        <Button type="submit" block size="lg" disabled={state === 'loading'} aria-disabled={state === 'loading'}>
          {state === 'loading' ? (<><Spinner /> {f.sending}</>) : (<><Send aria-hidden="true" /> {state === 'error' ? f.status.tryAgain : f.submitEnquiry}</>)}
        </Button>
        <p className="text-center text-sm text-navy-600">{f.privacy}</p>
        <span className="sr-only" aria-live="polite">{state === 'loading' ? f.sending : ''}</span>
      </form>
    </div>
  );
}
