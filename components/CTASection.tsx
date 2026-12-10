'use client';

import Link from 'next/link';
import { Phone, MessageCircle, PhoneCall, ClipboardList, ShieldCheck, FileText, ArrowRight, Check } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';
import { telHref, waHref } from '@/lib/clinic';

interface CTASectionProps {
  title?: string;
  subtitle?: string;
  variant?: 'default' | 'compact' | 'banner';
}

const CHECKLIST_WA = 'Namaste, please send me the free first-visit checklist (what to bring, symptom diary and medicine list).';

function openEnquiry() {
  window.dispatchEvent(new CustomEvent('open-enquiry-slider'));
}

const TRUST = [
  { icon: ShieldCheck, text: 'Private and confidential' },
  { icon: FileText, text: 'Your reports reviewed at the visit' },
  { icon: Check, text: 'Honest advice, including when you need another doctor' },
];

export default function CTASection({
  title = 'Get Clear, Honest Advice About Your Health Concern',
  subtitle = 'Talk to Dr Adnan Ahmad at German Homoeopathic Clinic, Prayagraj. Send a WhatsApp message or request a callback and the clinic will help you book a consultation.',
  variant = 'default',
}: CTASectionProps) {
  const waUrl = waHref(siteConfig.whatsappMessage);
  const checklistWa = waHref(CHECKLIST_WA);

  if (variant === 'compact') {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-green-200 bg-gradient-to-br from-green-50 to-white p-6">
        <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-green-100" aria-hidden />
        <h3 className="relative font-bold text-gray-900 text-lg mb-1.5">{title}</h3>
        <p className="relative text-gray-600 text-sm mb-4">{subtitle}</p>
        <div className="relative flex flex-wrap gap-2">
          <a href={waUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-green-600 text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-green-700 transition-colors shadow-sm">
            <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
          </a>
          <button type="button" onClick={openEnquiry} className="flex items-center gap-2 bg-gray-900 text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-gray-800 transition-colors">
            <PhoneCall className="h-4 w-4" /> Request a callback
          </button>
        </div>
        <Link href="/consultation-checklist" className="relative mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-green-700 hover:text-green-800">
          <ClipboardList className="h-4 w-4" /> Free first-visit checklist <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    );
  }

  if (variant === 'banner') {
    return (
      <section className="relative overflow-hidden bg-gradient-to-br from-green-800 via-green-700 to-emerald-800 text-white py-14 px-4">
        <div className="absolute inset-0 opacity-[0.07] [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:22px_22px]" aria-hidden />
        <div className="relative max-w-6xl mx-auto grid lg:grid-cols-[1.4fr_1fr] gap-10 items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-green-200 mb-3">German Homoeopathic Clinic · Prayagraj</p>
            <h2 className="text-2xl sm:text-4xl font-bold leading-tight mb-3">{title}</h2>
            <p className="text-green-50/90 mb-7 max-w-xl">{subtitle}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href={waUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-white text-green-800 px-6 py-3.5 rounded-xl font-bold hover:bg-green-50 transition-colors shadow-lg shadow-green-950/30">
                <MessageCircle className="h-5 w-5" /> Chat on WhatsApp
              </a>
              <button type="button" onClick={openEnquiry} className="flex items-center justify-center gap-2 bg-green-950/40 ring-1 ring-white/30 px-6 py-3.5 rounded-xl font-bold hover:bg-green-950/60 transition-colors">
                <PhoneCall className="h-5 w-5" /> Request a callback
              </button>
              <a href={telHref()} className="flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl font-semibold text-green-50 hover:text-white">
                <Phone className="h-5 w-5" /> {siteConfig.phone}
              </a>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-green-100">
              {TRUST.map((t) => (
                <li key={t.text} className="flex items-center gap-1.5"><t.icon className="h-4 w-4 text-green-300" />{t.text}</li>
              ))}
            </ul>
          </div>

          {/* Lead magnet */}
          <div className="rounded-2xl bg-white text-gray-900 p-6 shadow-2xl shadow-green-950/40">
            <div className="flex items-center gap-3 mb-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-green-700"><ClipboardList className="h-6 w-6" /></span>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-green-700">Free · Printable</p>
                <p className="font-bold leading-tight">First-Visit Checklist</p>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-4">Get more from your consultation. One page with what to bring, a 7-day symptom diary and a medicine list.</p>
            <ul className="space-y-1.5 text-sm text-gray-700 mb-5">
              {['Reports and prescriptions checklist', '7-day symptom diary', 'Medicine list template', 'Questions to ask the doctor'].map((i) => (
                <li key={i} className="flex items-center gap-2"><Check className="h-4 w-4 text-green-600 shrink-0" />{i}</li>
              ))}
            </ul>
            <div className="flex flex-col gap-2">
              <Link href="/consultation-checklist" className="flex items-center justify-center gap-2 bg-green-600 text-white px-4 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors">
                Open the free checklist <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={checklistWa} target="_blank" rel="noopener noreferrer" className="text-center text-sm font-medium text-green-700 hover:text-green-800">
                Or get it on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-green-700 to-green-900 text-white rounded-2xl p-8 sm:p-12">
      <div className="absolute -right-16 -bottom-16 h-56 w-56 rounded-full bg-white/5" aria-hidden />
      <div className="relative max-w-2xl mx-auto text-center">
        <h2 className="text-2xl sm:text-3xl font-bold mb-3">{title}</h2>
        <p className="text-green-100 mb-8 text-sm sm:text-base">{subtitle}</p>
        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <a href={waUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-white text-green-800 px-6 py-3.5 rounded-xl font-bold hover:bg-green-50 transition-colors shadow-lg">
            <MessageCircle className="h-5 w-5" /> Chat on WhatsApp
          </a>
          <button type="button" onClick={openEnquiry} className="flex items-center justify-center gap-2 ring-1 ring-white/40 px-6 py-3.5 rounded-xl font-bold hover:bg-white/10 transition-colors">
            <PhoneCall className="h-5 w-5" /> Request a callback
          </button>
        </div>
        <Link href="/consultation-checklist" className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-green-100 hover:text-white">
          <ClipboardList className="h-4 w-4" /> Free printable first-visit checklist <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <p className="text-green-200/80 text-xs mt-3">
          {siteConfig.openingHours ? `${siteConfig.openingHours} · ` : ''}Callback requests are answered during clinic hours.
        </p>
      </div>
    </section>
  );
}
