'use client';

import Changed from '@/components/Changed';
import { useState } from 'react';
import { Send, CircleCheck as CheckCircle, Loader as Loader2 } from 'lucide-react';
import ConsentCheckbox from '@/components/ConsentCheckbox';
import { getAttribution } from '@/lib/attribution';
import { track } from '@/lib/track';
import { clinic } from '@/lib/clinic';

const problems = [
  'Hair Fall',
  'Piles / Fissure / Fistula',
  'Skin Disease (Eczema, Psoriasis, Acne)',
  'Kidney Stone',
  'PCOS / Thyroid',
  'Migraine / Headache',
  'Digestive Issues',
  'Joint Pain / Arthritis',
  'Other',
];

export default function ConsultationForm() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    problem: problems[0],
    message: '',
    preferred_date: '',
    consultation_type: 'offline',
    preferred_branch: '',
    preferred_language: 'hi',
  });
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, ...getAttribution(), consent, page_url: window.location.pathname }),
      });

      if (res.ok) {
        track('appointment_request_submit', { consultation_type: form.consultation_type });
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
      <div className="max-w-2xl mx-auto my-12 bg-green-50 border border-green-200 rounded-xl p-8 text-center">
        <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-3" />
        <h2 className="font-bold text-gray-900 text-xl mb-2">Booking Request Received!</h2>
        <p className="text-gray-600">
          Dr Adnan Ahmad ki team aapko jald hi contact karegi aapki preferred date ke hisaab se.
          Agar urgent ho toh directly call ya WhatsApp karein.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto my-12 bg-white border border-gray-200 rounded-xl p-6 sm:p-8 shadow-sm">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Aapka Naam *</label>
            <input
              type="text"
              required
              placeholder="Full name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
            <input
              type="tel"
              required
              placeholder="+91 XXXXXXXXXX"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email (Optional)</label>
          <input
            type="email"
            placeholder="aapka@email.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Consultation Type *</label>
          <div className="flex gap-4">
            {[
              { value: 'offline', label: 'Clinic Visit' },
              { value: 'online', label: 'Online (if available)' },
            ].map((opt) => (
              <label key={opt.value} className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                <input
                  type="radio"
                  name="consultation_type"
                  value={opt.value}
                  checked={form.consultation_type === opt.value}
                  onChange={(e) => setForm({ ...form, consultation_type: e.target.value })}
                  className="h-4 w-4 text-green-600 focus:ring-green-500"
                />
                {opt.label}
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Kya Takleef Hai? *</label>
          <select
            value={form.problem}
            onChange={(e) => setForm({ ...form, problem: e.target.value })}
            className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white"
          >
            {problems.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Date</label>
          <input
            type="date"
            value={form.preferred_date}
            onChange={(e) => setForm({ ...form, preferred_date: e.target.value })}
            className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Additional Details</label>
          <textarea
            rows={3}
            placeholder="Symptoms, duration, pehle ka treatment..."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
          />
        </div>

        <Changed label="New: branch + language (for lead tracking)">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="preferred_branch" className="block text-sm font-medium text-gray-700 mb-1">Preferred clinic</label>
            <select
              id="preferred_branch"
              value={form.preferred_branch}
              onChange={(e) => { setForm({ ...form, preferred_branch: e.target.value }); track('branch_select'); }}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="">No preference / please advise</option>
              {clinic.branches.map((b) => (
                <option key={b.id} value={b.id}>{b.locality}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="preferred_language" className="block text-sm font-medium text-gray-700 mb-1">Preferred language</label>
            <select
              id="preferred_language"
              value={form.preferred_language}
              onChange={(e) => setForm({ ...form, preferred_language: e.target.value })}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="hi">Hindi</option>
              <option value="en">English</option>
              <option value="ur">Urdu</option>
            </select>
          </div>
        </div>
        </Changed>

        <Changed label="New: consent checkbox"><ConsentCheckbox id="consent-consultation" checked={consent} onChange={setConsent} /></Changed>
        {error && <p className="text-red-600 text-sm" role="alert">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 bg-green-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-green-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Booking...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Book Consultation
            </>
          )}
        </button>
        <p className="text-xs text-gray-400 text-center">
          Aapki jaankari sirf appointment ke liye use hogi.
        </p>
      </form>
    </div>
  );
}
