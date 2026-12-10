import Link from 'next/link';
import type { Metadata } from 'next';
import { Phone, MessageCircle, MapPin, Clock, Mail, CalendarCheck, ArrowRight } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';
import { telHref, waHref, hasVerifiedPhone, hasVerifiedWhatsapp } from '@/lib/clinic';
import LeadForm from '@/components/LeadForm';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Card, IconBadge, Notice } from '@/components/ds/Section';
import { buttonVariants } from '@/components/ds/Button';

export const metadata: Metadata = {
  title: 'Contact Dr Adnan Ahmad – Homeopathy Clinic Allahabad',
  description:
    'Contact Dr Adnan Ahmad, homeopathic doctor in Allahabad (Prayagraj). Book a visit or ask for a callback from German Homoeopathic Clinic.',
  alternates: { canonical: `${siteConfig.url}/contact` },
};

export default function ContactPage() {
  const wa = hasVerifiedWhatsapp();
  const tel = hasVerifiedPhone();

  return (
    <div className="bg-navy-50 pb-16">
      <Breadcrumbs items={[{ name: 'Contact', path: '/contact' }]} />
      <section className="on-dark bg-navy-950 px-4 py-12 text-white sm:px-6 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-[clamp(1.9rem,1.4rem+2vw,2.75rem)] font-extrabold leading-tight">Contact the clinic</h1>
          <p className="mt-3 max-w-2xl text-lg text-navy-200">Book a visit or leave your number. The clinic will get back to you.</p>
        </div>
      </section>

      <div className="mx-auto mt-8 grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-4">
          <Card className="flex gap-4">
            <IconBadge><CalendarCheck /></IconBadge>
            <div className="min-w-0">
              <h2 className="text-lg font-bold text-navy-950">Book an appointment</h2>
              <p className="mt-1 text-navy-600">Fill in a short form. The clinic calls you to confirm a time.</p>
              <Link href="/consultation" className={`${buttonVariants({ variant: 'primary', size: 'sm' })} mt-3`}>Book now <ArrowRight aria-hidden="true" /></Link>
            </div>
          </Card>

          {tel && (
            <Card className="flex gap-4">
              <IconBadge><Phone /></IconBadge>
              <div>
                <h2 className="text-lg font-bold text-navy-950">Call the clinic</h2>
                <a href={telHref()} className="mt-1 inline-flex min-h-[44px] items-center font-semibold text-green-800 underline underline-offset-4">{siteConfig.phone}</a>
              </div>
            </Card>
          )}

          {wa && (
            <Card className="flex gap-4">
              <IconBadge><MessageCircle /></IconBadge>
              <div>
                <h2 className="text-lg font-bold text-navy-950">WhatsApp</h2>
                <a href={waHref(siteConfig.whatsappMessage)} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex min-h-[44px] items-center font-semibold text-green-800 underline underline-offset-4">Send a message</a>
              </div>
            </Card>
          )}

          <Card className="flex gap-4">
            <IconBadge><MapPin /></IconBadge>
            <div>
              <h2 className="text-lg font-bold text-navy-950">Where we are</h2>
              <p className="mt-1 text-navy-700">{siteConfig.clinicName}</p>
              <p className="text-navy-700">Mundera and Kareli, {siteConfig.address}</p>
              <p className="mt-1 text-sm text-navy-600">Exact address and map: coming soon, after we check them.</p>
            </div>
          </Card>

          <Card className="flex gap-4">
            <IconBadge><Clock /></IconBadge>
            <div>
              <h2 className="text-lg font-bold text-navy-950">Timings</h2>
              <p className="mt-1 text-navy-700">{siteConfig.openingHours || 'Please ask the clinic for today’s timings.'}</p>
            </div>
          </Card>

          {siteConfig.email && (
            <Card className="flex gap-4">
              <IconBadge><Mail /></IconBadge>
              <div>
                <h2 className="text-lg font-bold text-navy-950">Email</h2>
                <a href={`mailto:${siteConfig.email}`} className="mt-1 inline-flex min-h-[44px] items-center font-semibold text-green-800 underline underline-offset-4">{siteConfig.email}</a>
              </div>
            </Card>
          )}

          <Notice tone="danger" title="Emergency?">This page is not for emergencies. Go to the nearest hospital or call 112.</Notice>
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <LeadForm idPrefix="contact" placement="contact_page" title="Request a callback" subtitle="Leave your name and number. The clinic will call you back." />
        </div>
      </div>
    </div>
  );
}
