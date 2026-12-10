'use client';

import Link from 'next/link';
import { Phone, MessageCircle, MapPin, Clock, Instagram, Youtube, CalendarCheck, PhoneCall } from 'lucide-react';
import { siteConfig, DISCLAIMER } from '@/lib/site-config';
import { telHref, waHref, hasVerifiedPhone, hasVerifiedWhatsapp, clinicLocations, isPublic } from '@/lib/clinic';
import { useLocale } from '@/lib/i18n/client';
import { buttonVariants } from '@/components/ds/Button';

const YOUTUBE = 'https://www.youtube.com/@Thehomeopath07';

export default function Footer({ topics }: { topics: Array<{ slug: string; name: string }> }) {
  const { t, locale } = useLocale();
  const hi = locale === 'hi';
  const linkCls = 'inline-flex min-h-[32px] min-w-[24px] items-center text-navy-300 hover:text-white hover:underline underline-offset-4';

  return (
    <footer className="on-dark bg-navy-950 text-navy-300 pb-20 lg:pb-0">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.3fr_1fr_1fr_1.1fr]">
        <div>
          <p className="font-display text-lg font-bold text-white">Dr Adnan Ahmad</p>
          <p className="mt-1 text-sm">{siteConfig.clinicName}</p>
          <ul className="mt-5 space-y-3 text-sm">
            {clinicLocations().map((b) => (
              <li key={b.id} className="flex items-start gap-2.5">
                <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-green-300" />
                <span>
                  <span className="block font-semibold text-white">{hi ? (b.id === 'mundera' ? 'मुंडेरा क्लिनिक' : 'करेली क्लिनिक') : b.label}</span>
                  {isPublic(b.address) ? <address className="not-italic">{b.address.value}</address> : <span>{hi ? 'करेली, प्रयागराज (पूरा पता जल्द)' : 'Kareli, Prayagraj (full address coming soon)'}</span>}
                </span>
              </li>
            ))}
            <li className="flex items-start gap-2.5"><Clock aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-green-300" />{siteConfig.openingHours || t.home.clinic.hoursPending}</li>
            {hasVerifiedPhone() && (
              <li className="flex items-start gap-2.5"><Phone aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-green-300" /><a href={telHref()} className="hover:text-white">{siteConfig.phone}</a></li>
            )}
          </ul>
          <div className="mt-5 flex gap-2">
            {siteConfig.socialLinks.instagram && (
              <a href={siteConfig.socialLinks.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid h-11 w-11 place-items-center rounded-xl bg-white/5 text-navy-200 hover:bg-white/10 hover:text-white">
                <Instagram aria-hidden="true" className="h-5 w-5" />
              </a>
            )}
            <a href={YOUTUBE} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="grid h-11 w-11 place-items-center rounded-xl bg-white/5 text-navy-200 hover:bg-white/10 hover:text-white">
              <Youtube aria-hidden="true" className="h-5 w-5" />
            </a>
          </div>
        </div>

        <nav aria-labelledby="ft-topics">
          <h2 id="ft-topics" className="mb-3 text-sm font-semibold uppercase tracking-[0.12em] text-white">{t.nav.health}</h2>
          <ul className="space-y-1 text-sm">
            {topics.map((d) => (
              <li key={d.slug}><Link href={`/${d.slug}`} className={linkCls}>{d.name}</Link></li>
            ))}
            <li><Link href="/diseases" className="inline-flex min-h-[32px] items-center font-semibold text-green-300 hover:text-green-200">{t.nav.allTopics} →</Link></li>
          </ul>
        </nav>

        <nav aria-labelledby="ft-links">
          <h2 id="ft-links" className="mb-3 text-sm font-semibold uppercase tracking-[0.12em] text-white">{hi ? 'जानकारी' : 'Information'}</h2>
          <ul className="space-y-1 text-sm">
            <li><Link href="/about" className={linkCls}>{t.nav.about}</Link></li>
            <li><Link href="/consultation" className={linkCls}>{t.nav.consult}</Link></li>
            <li><Link href="/videos" className={linkCls}>{t.nav.videos}</Link></li>
            <li><Link href="/blog" className={linkCls}>{t.nav.blog}</Link></li>
            <li><Link href="/clinic-locations" className={linkCls}>{hi ? 'क्लिनिक की जगहें' : 'Clinic locations'}</Link></li>
            <li><Link href="/consultation-checklist" className={linkCls}>{hi ? 'पहली मुलाक़ात की चेकलिस्ट' : 'First-visit checklist'}</Link></li>
            <li><Link href="/contact" className={linkCls}>{t.nav.contact}</Link></li>
          </ul>
        </nav>

        <div>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-[0.12em] text-white">{t.cta.book}</h2>
          <p className="mb-4 text-sm leading-relaxed">{t.home.contact.intro}</p>
          <div className="grid gap-2">
            <Link href="/consultation" className={buttonVariants({ variant: 'inverse', size: 'md', block: true })}><CalendarCheck aria-hidden="true" /> {t.cta.book}</Link>
            <button type="button" onClick={() => window.dispatchEvent(new CustomEvent('open-enquiry-slider'))} className={buttonVariants({ variant: 'inverseOutline', size: 'md', block: true })}>
              <PhoneCall aria-hidden="true" /> {t.cta.callback}
            </button>
            {hasVerifiedWhatsapp() && (
              <a href={waHref(siteConfig.whatsappMessage)} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: 'inverseOutline', size: 'md', block: true })}>
                <MessageCircle aria-hidden="true" /> {t.cta.whatsapp}
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
          <p className="text-sm leading-relaxed text-navy-300">{DISCLAIMER}</p>
          <div className="mt-4 flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} {siteConfig.clinicName}</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-1">
              <li><Link href="/privacy-policy" className={linkCls}>{hi ? 'प्राइवेसी' : 'Privacy policy'}</Link></li>
              <li><Link href="/terms" className={linkCls}>{hi ? 'शर्तें' : 'Terms of use'}</Link></li>
              <li><Link href="/policies/medical-disclaimer" className={linkCls}>{hi ? 'चिकित्सा अस्वीकरण' : 'Medical disclaimer'}</Link></li>
              <li><Link href="/policies/editorial-policy" className={linkCls}>{hi ? 'संपादकीय नीति' : 'Editorial policy'}</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
