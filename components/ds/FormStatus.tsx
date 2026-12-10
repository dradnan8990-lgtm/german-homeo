'use client';

import * as React from 'react';
import { CircleCheck, CircleAlert, Wrench } from 'lucide-react';
import { cn } from '@/lib/utils';

export type SubmitState = 'idle' | 'loading' | 'success' | 'error' | 'unavailable';

/**
 * Sends a form to one of our API routes and reports a clear state:
 *  success     – saved
 *  unavailable – the server has no database keys yet (503 not_configured); nothing was saved
 *  error       – network or server error; the visitor can try again
 */
export function useLeadSubmit(endpoint: '/api/lead' | '/api/consultation') {
  const [state, setState] = React.useState<SubmitState>('idle');
  const [serverMessage, setServerMessage] = React.useState('');

  const submit = React.useCallback(
    async (body: Record<string, unknown>): Promise<SubmitState> => {
      setState('loading');
      setServerMessage('');
      try {
        const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
        if (res.ok) {
          setState('success');
          return 'success';
        }
        const data = (await res.json().catch(() => ({}))) as { code?: string; error?: string };
        const next: SubmitState = res.status === 503 || data.code === 'not_configured' ? 'unavailable' : 'error';
        if (data.error && next === 'error' && res.status === 400) setServerMessage(data.error);
        setState(next);
        return next;
      } catch {
        setState('error');
        return 'error';
      }
    },
    [endpoint],
  );

  return { state, setState, submit, serverMessage, reset: () => setState('idle') };
}

/** Live region + message box for the result of a form. Focus moves here after submit. */
export const FormStatusMessage = React.forwardRef<
  HTMLDivElement,
  { state: SubmitState; title: string; body: React.ReactNode; action?: React.ReactNode; className?: string }
>(function FormStatusMessage({ state, title, body, action, className }, ref) {
  if (state === 'idle' || state === 'loading') return null;
  const tone = {
    success: { box: 'border-green-200 bg-green-50 text-green-900', Icon: CircleCheck, icon: 'text-green-700' },
    error: { box: 'border-red-200 bg-red-50 text-red-900', Icon: CircleAlert, icon: 'text-red-700' },
    unavailable: { box: 'border-amber-200 bg-amber-50 text-amber-950', Icon: Wrench, icon: 'text-amber-700' },
  }[state];
  return (
    <div ref={ref} tabIndex={-1} role={state === 'success' ? 'status' : 'alert'} className={cn('rounded-xl border p-4 outline-none', tone.box, className)}>
      <div className="flex gap-3">
        <tone.Icon aria-hidden="true" className={cn('mt-0.5 h-5 w-5 shrink-0', tone.icon)} />
        <div className="min-w-0">
          <p className="font-semibold">{title}</p>
          <div className="mt-1 text-sm leading-relaxed">{body}</div>
          {action && <div className="mt-3">{action}</div>}
        </div>
      </div>
    </div>
  );
});

export function Spinner({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn('inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-r-transparent', className)} />;
}
