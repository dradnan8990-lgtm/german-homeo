import Link from 'next/link';
import { CalendarCheck, Clock, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';
import { clinic, clinicLocations, directionsHref, mapEmbedSrc, isPublic, telHref, waHref, hasVerifiedPhone, hasVerifiedWhatsapp, type Branch } from '@/lib/clinic';
import { buttonVariants } from '@/components/ds/Button';
import { cn } from '@/lib/utils';

export interface LocationsCopy {
  directions: string;
  call: string;
  whatsapp: string;
  book: string;
  addressPending: string;
  mapTitle: (name: string) => string;
  mundera: string;
  kareli: string;
  hoursPending: string;
}

/**
 * One card per clinic location, each with its own map (only when the address is verified),
 * directions, call, WhatsApp and book. A location whose address is not confirmed shows a clear
 * "coming soon" note and no map, so we never send a patient to the wrong place.
 */
export default function OurLocations({ copy, locale, headingLevel = 'h3' }: { copy: LocationsCopy; locale: 'en' | 'hi'; headingLevel?: 'h2' | 'h3' }) {
  const branches = clinicLocations();
  const H = headingLevel;
  const blurb: Record<string, string> = { mundera: copy.mundera, kareli: copy.kareli };
  const nameHi: Record<string, string> = { mundera: 'मुंडेरा क्लिनिक', kareli: 'करेली क्लिनिक' };
  const consult = locale === 'hi' ? '/consultation?lang=hi' : '/consultation';

  return (
    <ul className="grid gap-6 lg:grid-cols-2">
      {branches.map((b: Branch) => {
        const name = locale === 'hi' ? nameHi[b.id] ?? b.label : b.label;
        const embed = mapEmbedSrc(b);
        const dir = directionsHref(b);
        const hasAddress = isPublic(b.address);
        return (
          <li key={b.id} className="flex flex-col overflow-hidden rounded-3xl border border-navy-100 bg-white shadow-card">
            <div className="relative aspect-[16/9] bg-navy-50">
              {embed ? (
                <iframe
                  src={embed}
                  title={copy.mapTitle(`${clinic.name.value}, ${name}`)}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full border-0"
                />
              ) : (
                <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_30%_30%,#e6f4ee,transparent_60%),radial-gradient(circle_at_80%_70%,#e7eef8,transparent_55%)] p-6 text-center">
                  <div>
                    <span aria-hidden="true" className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-white text-green-700 shadow-sm ring-1 ring-navy-100"><MapPin className="h-7 w-7" /></span>
                    <p className="mt-3 max-w-xs font-semibold text-navy-800">{copy.addressPending}</p>
                  </div>
                </div>
              )}
            </div>
            <div className="flex flex-1 flex-col p-6 sm:p-7">
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-green-700">{clinic.name.value}</p>
              <H className="mt-1 text-2xl font-bold text-navy-950">{name}</H>
              <p className="mt-1 text-navy-600">{blurb[b.id]}</p>
              <dl className="mt-4 space-y-2.5 text-navy-800">
                <div className="flex gap-3">
                  <dt><MapPin aria-hidden="true" className="mt-0.5 h-5 w-5 text-green-700" /><span className="sr-only">{locale === 'hi' ? 'पता' : 'Address'}</span></dt>
                  <dd>{hasAddress ? <address className="not-italic">{b.address.value}</address> : <span className="text-navy-600">{copy.addressPending}</span>}</dd>
                </div>
                {hasVerifiedPhone() && (
                  <div className="flex gap-3">
                    <dt><Phone aria-hidden="true" className="mt-0.5 h-5 w-5 text-green-700" /><span className="sr-only">{locale === 'hi' ? 'फ़ोन' : 'Phone'}</span></dt>
                    <dd><a href={telHref()} className="font-semibold underline-offset-4 hover:underline">{siteConfig.phone}</a></dd>
                  </div>
                )}
                <div className="flex gap-3">
                  <dt><Clock aria-hidden="true" className="mt-0.5 h-5 w-5 text-green-700" /><span className="sr-only">{locale === 'hi' ? 'समय' : 'Timings'}</span></dt>
                  <dd className="text-navy-600">{isPublic(b.hours) ? b.hours.value : copy.hoursPending}</dd>
                </div>
              </dl>
              <div className="mt-6 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap">
                {dir && (
                  <a href={dir} target="_blank" rel="noopener noreferrer" data-placement={`location_${b.id}`} className={cn(buttonVariants({ variant: 'primary', size: 'md' }), 'col-span-2 sm:col-auto')}>
                    <Navigation aria-hidden="true" /> {copy.directions}<span className="sr-only"> ({locale === 'hi' ? 'नए टैब में' : 'opens in a new tab'})</span>
                  </a>
                )}
                {hasVerifiedPhone() && (
                  <a href={telHref()} data-placement={`location_${b.id}`} className={buttonVariants({ variant: 'outline', size: 'md' })}>
                    <Phone aria-hidden="true" /> {copy.call}
                  </a>
                )}
                {hasVerifiedWhatsapp() && (
                  <a href={waHref(`${siteConfig.whatsappMessage} (${b.label})`)} target="_blank" rel="noopener noreferrer" data-placement={`location_${b.id}`} className={buttonVariants({ variant: 'whatsapp', size: 'md' })}>
                    <MessageCircle aria-hidden="true" /> {copy.whatsapp}
                  </a>
                )}
                <Link href={`${consult}${consult.includes('?') ? '&' : '?'}clinic=${b.id}`} className={cn(buttonVariants({ variant: 'ghost', size: 'md' }), 'col-span-2 sm:col-auto')}>
                  <CalendarCheck aria-hidden="true" /> {copy.book}
                </Link>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
