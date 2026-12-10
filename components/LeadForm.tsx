'use client';

import { useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { PhoneCall } from 'lucide-react';
import ConsentCheckbox from '@/components/ConsentCheckbox';
import { getAttribution } from '@/lib/attribution';
import { track } from '@/lib/track';
import { useLocale } from '@/lib/i18n/client';
import { DEFAULT_COUNTRY, validatePhone, toE164, type Country } from '@/lib/intl';
import { TextField, TextAreaField } from '@/components/ds/Field';
import { PhoneField } from '@/components/ds/PhoneField';
import { Button } from '@/components/ds/Button';
import { FormStatusMessage, Spinner, useLeadSubmit } from '@/components/ds/FormStatus';
import { cn } from '@/lib/utils';

interface LeadFormProps {
  title?: string;
  subtitle?: string;
  /** Inside the slide-in panel: no card chrome, no heading. */
  compact?: boolean;
  defaultProblem?: string;
  idPrefix?: string;
  placement?: string;
  className?: string;
}

type Errors = Partial<Record<'name' | 'phone' | 'consent', string>>;

/** Callback request form (name + phone + short note). Used on the homepage, contact page and slide-in panel. */
export default function LeadForm({ title, subtitle, compact = false, defaultProblem = '', idPrefix = 'lf', placement = 'body', className }: LeadFormProps) {
  const pathname = usePathname();
  const { t, locale } = useLocale();
  const f = t.form;
  const [name, setName] = useState('');
  const [country, setCountry] = useState<Country>(DEFAULT_COUNTRY);
  const [phone, setPhone] = useState('');
  const [problem, setProblem] = useState(defaultProblem);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const { state, submit, reset } = useLeadSubmit('/api/lead');
  const statusRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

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
    const result = await submit({
      name: name.trim(),
      phone: toE164(country, phone),
      problem: [problem.trim(), country.code !== 'IN' ? `[Country: ${country.name}]` : ''].filter(Boolean).join(' '),
      ...getAttribution(),
      consent,
      source: document.referrer || 'direct',
      page_url: pathname,
      lead_type: 'form',
    });
    if (result === 'success') track('lead_form_submit', { form: placement });
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  const titleId = `${idPrefix}-title`;

  if (state === 'success') {
    return (
      <div className={cn(!compact && 'rounded-2xl border border-navy-100 bg-white p-6 shadow-card sm:p-8', className)}>
        <FormStatusMessage
          ref={statusRef}
          state="success"
          title={f.status.successTitle}
          body={f.status.successBody}
          action={
            <Button variant="outline" size="sm" onClick={() => { setName(''); setPhone(''); setProblem(''); setConsent(false); reset(); }}>
              {f.status.sendAnother}
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <div className={cn(!compact && 'rounded-2xl border border-navy-100 bg-white p-6 shadow-card sm:p-8', className)}>
      {!compact && (title || subtitle) && (
        <div className="mb-5">
          {title && <h3 id={titleId} className="text-xl font-bold text-navy-950">{title}</h3>}
          {subtitle && <p className="mt-1 text-sm leading-relaxed text-navy-600">{subtitle}</p>}
        </div>
      )}
      <form ref={formRef} onSubmit={handleSubmit} noValidate aria-labelledby={!compact && title ? titleId : undefined} className="space-y-4">
        {Object.keys(errors).length > 1 && (
          <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-800">{f.errors.summary}</p>
        )}
        <TextField
          id={`${idPrefix}-name`}
          label={f.name}
          required
          requiredText={f.required}
          autoComplete="name"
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
          hint={f.phoneHint}
          locale={locale}
        />
        <TextAreaField
          id={`${idPrefix}-problem`}
          label={f.concern}
          hint={f.concernHint}
          rows={compact ? 3 : 3}
          value={problem}
          onChange={(e) => setProblem(e.target.value)}
          maxLength={500}
        />
        <div>
          <ConsentCheckbox id={`${idPrefix}-consent`} checked={consent} onChange={setConsent} invalid={!!errors.consent} describedBy={errors.consent ? `${idPrefix}-consent-error` : undefined} />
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
          {state === 'loading' ? (<><Spinner /> {f.sending}</>) : (<><PhoneCall aria-hidden="true" /> {state === 'error' ? f.status.tryAgain : f.submitCallback}</>)}
        </Button>
        <p className="text-center text-sm text-navy-600">{f.privacy}</p>
        <span className="sr-only" aria-live="polite">{state === 'loading' ? f.sending : ''}</span>
      </form>
    </div>
  );
}
