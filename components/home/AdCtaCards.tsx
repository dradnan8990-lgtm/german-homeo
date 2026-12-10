'use client';

import Link from 'next/link';
import { ArrowRight, CalendarCheck, MessageCircle, Phone, PhoneCall } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';
import { telHref, waHref, hasVerifiedPhone, hasVerifiedWhatsapp } from '@/lib/clinic';
import { cn } from '@/lib/utils';

type Card = { tag: string; title: string; body: string; action: string };
export interface AdCtaCopy { whatsapp: Card; call: Card; book: Card; callback: Card }

const base =
  'group relative isolate flex h-full min-h-[208px] flex-col overflow-hidden rounded-3xl p-6 text-left text-white shadow-raised ring-1 ring-white/10 transition duration-200 hover:-translate-y-1 hover:shadow-2xl focus-visible:-translate-y-1 motion-reduce:transform-none sm:p-7';

/** Decorative glow and rings, so the cards read as bold ad tiles rather than flat boxes. */
function Glow({ from }: { from: string }) {
  return (
    <>
      <span aria-hidden="true" className={cn('pointer-events-none absolute -right-16 -top-16 -z-10 h-56 w-56 rounded-full opacity-60 blur-2xl transition-opacity group-hover:opacity-90', from)} />
      <span aria-hidden="true" className="pointer-events-none absolute -bottom-20 -right-10 -z-10 h-48 w-48 rounded-full border-[18px] border-white/[0.06]" />
    </>
  );
}

function Body({ c, Icon, phone }: { c: Card; Icon: typeof Phone; phone?: string }) {
  return (
    <>
      <div className="flex items-start justify-between gap-3">
        <span aria-hidden="true" className="grid h-14 w-14 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/25 backdrop-blur">
          <Icon aria-hidden="true" className="h-7 w-7" />
        </span>
        <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] ring-1 ring-white/20">{c.tag}</span>
      </div>
      {/* spans, not h3/p: one card is a <button>, which may only hold phrasing content */}
      <span className="mt-5 block font-display text-2xl font-extrabold leading-tight">{c.title}</span>
      <span className="mt-1.5 block flex-1 text-[0.98rem] leading-relaxed text-white/90">{c.body}</span>
      {phone && <span className="mt-2 block font-display text-lg font-bold tracking-wide">{phone}</span>}
      <span className="mt-5 inline-flex items-center gap-2 self-start rounded-full bg-white px-4 py-2.5 text-sm font-bold text-navy-950 shadow-sm transition group-hover:gap-3">
        {c.action} <ArrowRight aria-hidden="true" className="h-4 w-4" />
      </span>
    </>
  );
}

/** Four bold, advert-style action cards: WhatsApp, Call, Book, Callback. */
export default function AdCtaCards({ copy, bookHref = '/consultation', className }: { copy: AdCtaCopy; bookHref?: string; className?: string }) {
  const wa = hasVerifiedWhatsapp();
  const call = hasVerifiedPhone();
  return (
    <ul className={cn('grid gap-4 sm:grid-cols-2 lg:grid-cols-4', className)}>
      {wa && (
        <li>
          <a href={waHref(siteConfig.whatsappMessage)} target="_blank" rel="noopener noreferrer" data-placement="cta_card" className={cn(base, 'bg-gradient-to-br from-[#0E7A3E] via-[#0b6a4b] to-[#064e3b]')}>
            <Glow from="bg-green-300/50" />
            <Body c={copy.whatsapp} Icon={MessageCircle} />
            <span className="sr-only"> (opens WhatsApp in a new tab)</span>
          </a>
        </li>
      )}
      {call && (
        <li>
          <a href={telHref()} data-placement="cta_card" className={cn(base, 'bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950')}>
            <Glow from="bg-teal-400/40" />
            <Body c={copy.call} Icon={Phone} phone={siteConfig.phone} />
          </a>
        </li>
      )}
      <li>
        <Link href={bookHref} className={cn(base, 'bg-gradient-to-br from-teal-600 via-teal-700 to-teal-900')}>
          <Glow from="bg-teal-300/50" />
          <Body c={copy.book} Icon={CalendarCheck} />
        </Link>
      </li>
      <li>
        <button type="button" onClick={() => window.dispatchEvent(new CustomEvent('open-enquiry-slider'))} className={cn(base, 'w-full bg-gradient-to-br from-[#1d3a63] via-navy-800 to-[#0e2a3f]')}>
          <Glow from="bg-green-400/40" />
          <Body c={copy.callback} Icon={PhoneCall} />
        </button>
      </li>
    </ul>
  );
}
