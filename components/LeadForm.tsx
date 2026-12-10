'use client';

import Changed from '@/components/Changed';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Send, CircleCheck as CheckCircle, Loader as Loader2 } from 'lucide-react';
import ConsentCheckbox from '@/components/ConsentCheckbox';
import { getAttribution } from '@/lib/attribution';
import { track } from '@/lib/track';


interface LeadFormProps {
  title?: string;
  subtitle?: string;
  compact?: boolean;
  defaultProblem?: string;
}

export default function LeadForm({ title = 'Request a Homeopathy Consultation', subtitle = 'Tell us about your concern. Dr Adnan Ahmad will reply as soon as possible.', compact = false, defaultProblem = '' }: LeadFormProps) {
  const pathname = usePathname();
  const [form, setForm] = useState({ name: '', phone: '', problem: defaultProblem });
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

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
        track('lead_form_submit', { form: 'lead_form' });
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

  if (success) {
    return (
      <div className={`${compact ? 'p-4' : 'p-6 sm:p-8'} bg-green-50 border border-green-200 rounded-xl text-center`}>
        <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-3" />
        <h3 className="font-bold text-gray-900 text-lg mb-2">Your Request Was Sent</h3>
        <p className="text-gray-600 text-sm">
          Dr Adnan Ahmad or the clinic team will contact you soon. For urgent help, please call the clinic.
        </p>
      </div>
    );
  }

  return (
    <div className={`${compact ? 'p-4' : 'p-6 sm:p-8'} bg-white border border-gray-200 rounded-xl shadow-sm`}>
      {!compact && (
        <>
          <h3 className="font-bold text-gray-900 text-xl mb-1">{title}</h3>
          <p className="text-gray-500 text-sm mb-5">{subtitle}</p>
        </>
      )}
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Your Name *</label>
          <input
            type="text"
            required
            placeholder="Enter your full name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Phone Number *</label>
          <input
            type="tel"
            required
            placeholder="+91 XXXXXXXXXX"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">What health concern can we help with?</label>
          <textarea
            rows={compact ? 2 : 3}
            placeholder="Optional: a few words about your concern"
            value={form.problem}
            onChange={(e) => setForm({ ...form, problem: e.target.value })}
            className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
          />
        </div>
        <Changed label="New: consent checkbox"><ConsentCheckbox id={`consent-${compact ? 'c' : 'f'}`} checked={consent} onChange={setConsent} /></Changed>
        {error && <p className="text-red-600 text-xs" role="alert">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 bg-green-600 text-white py-3 px-4 rounded-lg font-semibold text-sm hover:bg-green-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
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
    </div>
  );
}
