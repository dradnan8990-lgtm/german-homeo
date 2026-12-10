'use client';

import Link from 'next/link';
import { Phone, MessageCircle, PhoneCall, ClipboardList, ShieldCheck, FileText, ArrowRight, Check, CalendarCheck } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';
import { telHref, waHref, hasVerifiedPhone, hasVerifiedWhatsapp } from '@/lib/clinic';
import { buttonVariants } from '@/components/ds/Button';
import { cn } from '@/lib/utils';

interface CTASectionProps {
  title?: string;
  subtitle?: string;
  variant?: 'default' | 'compact' | 'banner';
}

function openEnquiry() {
  window.dispatchEvent(new CustomEvent('open-enquiry-slider'));
}

const TRUST = [
  { icon: ShieldCheck, text: 'Your details stay private' },
  { icon: FileText, text: 'The doctor checks your reports' },
  { icon: Check, text: 'Honest advice, even if you need another doctor' },
];

/**
 * Booking call-to-action used at the end of pages.
 * Phone and WhatsApp buttons only appear once those numbers are verified in lib/clinic.ts,
 * so every button that shows really works.
 */
export default function CTASection({
  title = 'Get clear, honest help for your health problem',
  subtitle = 'Talk to Dr Adnan Ahmad at German Homoeopathic Clinic, Prayagraj. Book a visit or ask for a callback.',
  variant = 'default',
}: CTASectionProps) {
  const wa = hasVerifiedWhatsapp() ? waHref(siteConfig.whatsappMessage) : null;
  const tel = hasVerifiedPhone() ? telHref() : null;

  if (variant === 'compact') {
    return (
      <div className="rounded-2xl border border-green-200 bg-green-50/70 p-6">
        <h3 className="mb-1.5 text-lg font-bold text-navy-950">{title}</h3>
        <p className="mb-4 text-sm text-navy-700">{subtitle}</p>
        <div className="flex flex-col gap-2">
          <Link href="/consultation" className={buttonVariants({ variant: 'primary', size: 'sm', block: true })}><CalendarCheck aria-hidden="true" /> Book an appointment</Link>
          <button type="button" onClick={openEnquiry} className={buttonVariants({ variant: 'outline', size: 'sm', block: true })}><PhoneCall aria-hidden="true" /> Request a callback</button>
          {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: 'whatsapp', size: 'sm', block: true })}><MessageCircle aria-hidden="true" /> WhatsApp us</a>}
        </div>
        <Link href="/consultation-checklist" className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-green-800 hover:underline">
          <ClipboardList aria-hidden="true" className="h-4 w-4" /> Free first-visit checklist <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
        </Link>
      </div>
    );
  }

  const actions = (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <Link href="/consultation" className={buttonVariants({ variant: 'inverse', size: 'lg' })}><CalendarCheck aria-hidden="true" /> Book an appointment</Link>
      <button type="button" onClick={openEnquiry} className={buttonVariants({ variant: 'inverseOutline', size: 'lg' })}><PhoneCall aria-hidden="true" /> Request a callback</button>
      {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: 'whatsapp', size: 'lg' })}><MessageCircle aria-hidden="true" /> WhatsApp us</a>}
      {tel && <a href={tel} className={buttonVariants({ variant: 'inverseOutline', size: 'lg' })}><Phone aria-hidden="true" /> {siteConfig.phone}</a>}
    </div>
  );

  if (variant === 'banner') {
    return (
      <section className="on-dark bg-navy-950 px-4 py-14 text-white sm:px-6 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-green-300">German Homoeopathic Clinic · Prayagraj</p>
            <h2 className="mb-3 text-[clamp(1.5rem,1.2rem+1.2vw,2.25rem)] font-bold leading-tight">{title}</h2>
            <p className="mb-7 max-w-xl text-navy-200">{subtitle}</p>
            {actions}
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-navy-200">
              {TRUST.map((t) => (
                <li key={t.text} className="flex items-center gap-2"><t.icon aria-hidden="true" className="h-4 w-4 text-green-300" />{t.text}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-white p-6 text-navy-900 shadow-raised">
            <div className="mb-3 flex items-center gap-3">
              <span aria-hidden="true" className="grid h-11 w-11 place-items-center rounded-xl bg-green-50 text-green-700 ring-1 ring-green-100"><ClipboardList className="h-5 w-5" /></span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-green-800">Free · Printable</p>
                <p className="font-bold leading-tight text-navy-950">First-visit checklist</p>
              </div>
            </div>
            <p className="mb-4 text-sm text-navy-700">One page: what to bring, a 7-day symptom diary and a medicine list.</p>
            <ul className="mb-5 space-y-1.5 text-sm text-navy-800">
              {['Reports and prescriptions', '7-day symptom diary', 'Medicine list', 'Questions to ask the doctor'].map((i) => (
                <li key={i} className="flex items-center gap-2"><Check aria-hidden="true" className="h-4 w-4 shrink-0 text-green-700" />{i}</li>
              ))}
            </ul>
            <Link href="/consultation-checklist" className={buttonVariants({ variant: 'primary', size: 'md', block: true })}>
              Open the free checklist <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={cn('on-dark rounded-2xl bg-navy-950 p-8 text-white sm:p-12')}>
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="mb-3 text-2xl font-bold sm:text-3xl">{title}</h2>
        <p className="mb-8 text-navy-200">{subtitle}</p>
        <div className="flex justify-center">{actions}</div>
        <Link href="/consultation-checklist" className="mt-5 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-green-300 hover:text-green-200">
          <ClipboardList aria-hidden="true" className="h-4 w-4" /> Free printable first-visit checklist <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
        </Link>
      </div>
    </section>
  );
}
