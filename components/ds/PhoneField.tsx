'use client';

import * as React from 'react';
import { countries, getCountry, type Country } from '@/lib/intl';
import { FieldLabel, FieldMessage, inputBase } from './Field';
import { cn } from '@/lib/utils';

/**
 * Country-aware phone input: a country-code picker plus the national number.
 * The example number and length check change with the country.
 */
export function PhoneField({
  id,
  label,
  countryLabel,
  country,
  onCountryChange,
  value,
  onChange,
  error,
  hint,
  required,
  requiredText,
  locale = 'en',
}: {
  id: string;
  label: React.ReactNode;
  countryLabel: string;
  country: Country;
  onCountryChange: (c: Country) => void;
  value: string;
  onChange: (v: string) => void;
  error?: React.ReactNode;
  hint?: React.ReactNode;
  required?: boolean;
  requiredText?: string;
  locale?: 'en' | 'hi';
}) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined;
  return (
    <div>
      <FieldLabel htmlFor={id} required={required} requiredText={requiredText}>{label}</FieldLabel>
      <div className="flex gap-2">
        <div className="relative w-[7.5rem] shrink-0">
          <label htmlFor={`${id}-country`} className="sr-only">{countryLabel}</label>
          <select
            id={`${id}-country`}
            value={country.code}
            autoComplete="tel-country-code"
            onChange={(e) => onCountryChange(getCountry(e.target.value))}
            className={cn(inputBase, 'h-12 appearance-none pl-3 pr-8 text-[0.95rem]')}
          >
            {countries.map((c) => (
              <option key={c.code} value={c.code}>
                {c.code} {c.dial} · {locale === 'hi' ? c.nameHi : c.name}
              </option>
            ))}
          </select>
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-500"><path fillRule="evenodd" d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" /></svg>
        </div>
        <input
          id={id}
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          required={required}
          placeholder={country.example}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(inputBase, 'h-12 min-w-0 flex-1')}
        />
      </div>
      <FieldMessage id={errorId} tone="error">{error}</FieldMessage>
      <FieldMessage id={hintId} tone="hint">{hint}</FieldMessage>
    </div>
  );
}
