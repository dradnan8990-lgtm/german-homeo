'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

/**
 * Accessible form fields.
 *  - every input has a visible <label> joined by htmlFor/id
 *  - hint and error are joined with aria-describedby
 *  - errors set aria-invalid and are written in words, not only colour (WCAG 3.3.1, 1.4.1)
 *  - inputs are 48px tall, 16px text (no iOS zoom-on-focus), autocomplete set by callers
 */

export const inputBase =
  'block w-full rounded-xl border border-navy-300 bg-white px-3.5 text-base text-navy-950 placeholder:text-navy-500 shadow-sm transition-colors focus:border-green-700 focus:outline-none focus:ring-[3px] focus:ring-green-700/25 disabled:bg-navy-50 aria-[invalid=true]:border-red-600 aria-[invalid=true]:focus:ring-red-600/25';

function useFieldIds(id: string, hint?: React.ReactNode, error?: React.ReactNode) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  return { hintId, errorId, describedBy: [errorId, hintId].filter(Boolean).join(' ') || undefined };
}

export function FieldLabel({ htmlFor, children, required, requiredText = 'required', className }: { htmlFor: string; children: React.ReactNode; required?: boolean; requiredText?: string; className?: string }) {
  return (
    <label htmlFor={htmlFor} className={cn('mb-1.5 block text-sm font-semibold text-navy-900', className)}>
      {children}
      {required && (
        <>
          <span aria-hidden="true" className="ml-0.5 text-red-700">*</span>
          <span className="sr-only"> ({requiredText})</span>
        </>
      )}
    </label>
  );
}

export function FieldMessage({ id, tone, children }: { id?: string; tone: 'hint' | 'error'; children?: React.ReactNode }) {
  if (!children || !id) return null;
  return (
    <p id={id} className={cn('mt-1.5 text-sm', tone === 'error' ? 'flex items-start gap-1.5 font-medium text-red-700' : 'text-navy-600')}>
      {tone === 'error' && (
        <svg aria-hidden="true" viewBox="0 0 20 20" className="mt-0.5 h-4 w-4 shrink-0" fill="currentColor"><path fillRule="evenodd" d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-8-5a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-1.5 0v-4.5A.75.75 0 0 1 10 5Zm0 10a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" clipRule="evenodd" /></svg>
      )}
      {tone === 'error' && <span className="sr-only">Error: </span>}
      <span>{children}</span>
    </p>
  );
}

type Common = { id: string; label: React.ReactNode; hint?: React.ReactNode; error?: React.ReactNode; requiredText?: string; wrapperClassName?: string };

export const TextField = React.forwardRef<HTMLInputElement, Common & React.InputHTMLAttributes<HTMLInputElement>>(function TextField(
  { id, label, hint, error, requiredText, wrapperClassName, className, required, ...props },
  ref,
) {
  const { hintId, errorId, describedBy } = useFieldIds(id, hint, error);
  return (
    <div className={wrapperClassName}>
      <FieldLabel htmlFor={id} required={required} requiredText={requiredText}>{label}</FieldLabel>
      <input ref={ref} id={id} required={required} aria-invalid={error ? true : undefined} aria-describedby={describedBy} className={cn(inputBase, 'h-12', className)} {...props} />
      <FieldMessage id={errorId} tone="error">{error}</FieldMessage>
      <FieldMessage id={hintId} tone="hint">{hint}</FieldMessage>
    </div>
  );
});

export const TextAreaField = React.forwardRef<HTMLTextAreaElement, Common & React.TextareaHTMLAttributes<HTMLTextAreaElement>>(function TextAreaField(
  { id, label, hint, error, requiredText, wrapperClassName, className, required, ...props },
  ref,
) {
  const { hintId, errorId, describedBy } = useFieldIds(id, hint, error);
  return (
    <div className={wrapperClassName}>
      <FieldLabel htmlFor={id} required={required} requiredText={requiredText}>{label}</FieldLabel>
      <textarea ref={ref} id={id} required={required} aria-invalid={error ? true : undefined} aria-describedby={describedBy} className={cn(inputBase, 'min-h-[6rem] resize-y py-3', className)} {...props} />
      <FieldMessage id={errorId} tone="error">{error}</FieldMessage>
      <FieldMessage id={hintId} tone="hint">{hint}</FieldMessage>
    </div>
  );
});

export const SelectField = React.forwardRef<HTMLSelectElement, Common & React.SelectHTMLAttributes<HTMLSelectElement>>(function SelectField(
  { id, label, hint, error, requiredText, wrapperClassName, className, required, children, ...props },
  ref,
) {
  const { hintId, errorId, describedBy } = useFieldIds(id, hint, error);
  return (
    <div className={wrapperClassName}>
      <FieldLabel htmlFor={id} required={required} requiredText={requiredText}>{label}</FieldLabel>
      <div className="relative">
        <select ref={ref} id={id} required={required} aria-invalid={error ? true : undefined} aria-describedby={describedBy} className={cn(inputBase, 'h-12 appearance-none pr-10', className)} {...props}>
          {children}
        </select>
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-navy-500"><path fillRule="evenodd" d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" /></svg>
      </div>
      <FieldMessage id={errorId} tone="error">{error}</FieldMessage>
      <FieldMessage id={hintId} tone="hint">{hint}</FieldMessage>
    </div>
  );
});

/** Radio cards inside a fieldset with a legend (WCAG 1.3.1). */
export function RadioCards<T extends string>({
  name,
  legend,
  value,
  onChange,
  options,
  error,
}: {
  name: string;
  legend: React.ReactNode;
  value: T;
  onChange: (v: T) => void;
  options: Array<{ value: T; label: React.ReactNode; description?: React.ReactNode; disabled?: boolean }>;
  error?: React.ReactNode;
}) {
  const errorId = error ? `${name}-error` : undefined;
  return (
    <fieldset aria-describedby={errorId}>
      <legend className="mb-1.5 text-sm font-semibold text-navy-900">{legend}</legend>
      <div className="grid gap-2 sm:grid-cols-2">
        {options.map((o) => (
          <label
            key={o.value}
            className={cn(
              'relative flex cursor-pointer items-start gap-3 rounded-xl border bg-white p-3.5 transition-colors focus-within:ring-[3px] focus-within:ring-green-700/25',
              value === o.value ? 'border-green-700 bg-green-50/60' : 'border-navy-200 hover:border-navy-300',
              o.disabled && 'cursor-not-allowed opacity-60',
            )}
          >
            <input type="radio" name={name} value={o.value} checked={value === o.value} disabled={o.disabled} onChange={() => onChange(o.value)} className="mt-1 h-4 w-4 shrink-0 accent-green-700" />
            <span className="min-w-0">
              <span className="block text-sm font-semibold text-navy-950">{o.label}</span>
              {o.description && <span className="mt-0.5 block text-sm text-navy-600">{o.description}</span>}
            </span>
          </label>
        ))}
      </div>
      <FieldMessage id={errorId} tone="error">{error}</FieldMessage>
    </fieldset>
  );
}
