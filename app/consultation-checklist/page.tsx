import type { Metadata } from 'next';
import Link from 'next/link';
import { ClipboardList, MessageCircle } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';
import { waHref } from '@/lib/clinic';
import PrintButton from './PrintButton';
import Breadcrumbs from '@/components/Breadcrumbs';

/**
 * Free lead magnet: a practical, printable checklist. It contains no medical claims or
 * advice beyond "bring your reports, keep a diary, list your medicines, keep taking
 * prescribed medicine, call 112 in an emergency", so it is live without clinical review.
 */
export const metadata: Metadata = {
  title: 'Free First-Visit Checklist: What to Bring, Symptom Diary and Medicine List',
  description: 'A free printable checklist for your doctor or homeopathy visit in Prayagraj: what to bring, a 7-day symptom diary, a medicine list and questions to ask.',
  alternates: { canonical: `${siteConfig.url}/consultation-checklist` },
};

const BRING = ['Recent blood tests, scans and X-ray reports (newest first)', 'All current prescriptions', 'Hospital discharge summaries', 'Strips or bottles of every medicine you take', 'Your symptom diary (below)', 'Your questions, written down', 'A family member, if you would like support'];
const QUESTIONS = ['What could be causing my symptoms?', 'Do I need any tests or another doctor first?', 'What can this visit realistically help with, and what can it not do?', 'How will we know if it is not working, and what then?', 'What will visits and medicines cost?'];
const DAYS = ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'];

export default function ChecklistPage() {
  return (
    <>
      <div className="print:hidden"><Breadcrumbs items={[{ name: 'First-Visit Checklist', path: '/consultation-checklist' }]} /></div>
      <section className="bg-gradient-to-br from-gray-900 to-green-900 text-white py-12 px-4 print:hidden">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-green-500/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-green-300"><ClipboardList className="h-4 w-4" /> Free · Printable</span>
          <h1 className="text-3xl sm:text-4xl font-bold mt-4 mb-3">Your First-Visit Checklist</h1>
          <p className="text-gray-300">Print it or save it on your phone. Arriving prepared helps any doctor understand your problem faster.</p>
          <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
            <PrintButton />
            <a href={waHref('Namaste, I have my first-visit checklist ready. I would like to book a consultation.')} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-500 px-5 py-3 font-semibold hover:bg-green-400"><MessageCircle className="h-5 w-5" /> Book on WhatsApp</a>
          </div>
        </div>
      </section>

      <article className="max-w-3xl mx-auto px-4 py-10 space-y-10 text-gray-800 print:py-0">
        <h1 className="hidden print:block text-2xl font-bold">First-Visit Checklist · {siteConfig.clinicName}</h1>

        <section>
          <h2 className="text-xl font-bold mb-3">1. What to bring</h2>
          <ul className="space-y-2">
            {BRING.map((b) => <li key={b} className="flex gap-3"><span className="mt-0.5 h-5 w-5 shrink-0 rounded border-2 border-green-600" />{b}</li>)}
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">2. Seven-day symptom diary</h2>
          <p className="text-sm text-gray-600 mb-3">Score your main symptom from 0 (none) to 10 (worst). Write what actually happened, not guesses.</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-gray-300">
              <thead className="bg-green-50"><tr>{['Day', 'Symptom & score (0–10)', 'When / how long', 'Possible trigger', 'What you took'].map((h) => <th key={h} className="border border-gray-300 px-2 py-2 text-left">{h}</th>)}</tr></thead>
              <tbody>{DAYS.map((d) => <tr key={d}><td className="border border-gray-300 px-2 py-3 font-medium">{d}</td>{[1, 2, 3, 4].map((i) => <td key={i} className="border border-gray-300" />)}</tr>)}</tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">3. My medicine list</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-gray-300">
              <thead className="bg-green-50"><tr>{['Medicine', 'Strength', 'How often', 'For what', 'Prescribed by'].map((h) => <th key={h} className="border border-gray-300 px-2 py-2 text-left">{h}</th>)}</tr></thead>
              <tbody>{[1, 2, 3, 4, 5].map((r) => <tr key={r}>{[1, 2, 3, 4, 5].map((i) => <td key={i} className="border border-gray-300 py-3" />)}</tr>)}</tbody>
            </table>
          </div>
          <p className="text-sm text-gray-600 mt-2">Include homeopathic, Ayurvedic and herbal products, vitamins and painkillers you buy yourself.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">4. Questions to ask the doctor</h2>
          <ul className="space-y-2">{QUESTIONS.map((q) => <li key={q} className="flex gap-3"><span className="mt-0.5 h-5 w-5 shrink-0 rounded border-2 border-green-600" />{q}</li>)}</ul>
        </section>

        <section className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900">
          <strong>Important:</strong> keep taking any medicine prescribed by your doctor. For chest pain, stroke signs, severe breathlessness, heavy bleeding or a fit, call 112 now. Do not wait for an appointment.
        </section>

        <section className="rounded-2xl bg-green-50 border border-green-200 p-6 text-center print:hidden">
          <h2 className="text-xl font-bold mb-2">Ready to book?</h2>
          <p className="text-gray-600 mb-4">Send a WhatsApp message or request a callback. Bring this checklist to your visit.</p>
          <Link href="/consultation" className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700">Request a consultation</Link>
        </section>
      </article>
    </>
  );
}
