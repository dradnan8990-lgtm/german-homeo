import type { Metadata } from 'next';
import Link from 'next/link';
import { CalendarCheck, Stethoscope, BadgeCheck, FileText, Clock, Building2, Languages, Ear, Handshake, ShieldAlert, RefreshCcw, CircleDashed, ArrowRight } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';
import { doctor, publicValue } from '@/lib/clinic';
import CTASection from '@/components/CTASection';
import Breadcrumbs from '@/components/Breadcrumbs';
import { DoctorProfileSchema } from '@/components/StructuredData';
import { Section, SectionHeader, Card, IconBadge, Badge } from '@/components/ds/Section';
import { buttonVariants } from '@/components/ds/Button';
import { EnquirySliderButton } from '@/components/EnquirySliderButton';
import { liveHref } from '@/lib/content';

export const metadata: Metadata = {
  title: 'About Dr Adnan Ahmad – Homeopathic Doctor Allahabad (Prayagraj)',
  description:
    'About Dr Adnan Ahmad, homeopathic doctor at German Homoeopathic Clinic in Mundera and Kareli, Prayagraj (Allahabad). How visits work and how to contact the clinic.',
  alternates: { canonical: `${siteConfig.url}/about` },
};

const approach = [
  { Icon: Ear, title: 'Listening first', desc: 'At the first visit, the doctor asks about your problem, your past health, your medicines and your reports.' },
  { Icon: Handshake, title: 'Working with your doctors', desc: 'Keep taking the medicines your doctor gave you. Tell your other doctors what you take.' },
  { Icon: ShieldAlert, title: 'Clear limits', desc: 'If a problem is serious, sudden or getting worse, you need a hospital check. We will tell you when.' },
  { Icon: RefreshCcw, title: 'Follow-up', desc: 'We check how you are doing at each visit. Results are not the same for everyone, and nobody can promise them.' },
];

export default function AboutPage() {
  const regHref = liveHref('guides', 'how-to-check-a-doctors-registration');
  const facts = [
    { Icon: Stethoscope, label: 'Name', value: doctor.name.value },
    { Icon: BadgeCheck, label: 'Qualification', value: publicValue(doctor.qualification) },
    { Icon: FileText, label: 'Registration', value: publicValue(doctor.registration) },
    { Icon: Clock, label: 'Years in practice', value: publicValue(doctor.experienceYears) },
    { Icon: Languages, label: 'Languages', value: publicValue(doctor.languages) },
    { Icon: Building2, label: 'Clinic', value: `${siteConfig.clinicName}, Prayagraj` },
  ];

  return (
    <>
      <DoctorProfileSchema />
      <Breadcrumbs items={[{ name: 'About Dr Adnan Ahmad', path: '/about' }]} />

      <section aria-labelledby="doc-title" className="on-dark bg-navy-950 px-4 py-12 text-white sm:px-6 sm:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-[18rem_1fr] lg:grid-cols-[22rem_1fr] lg:gap-16">
          <div className="mx-auto w-full max-w-[18rem] overflow-hidden rounded-[1.75rem] ring-1 ring-white/10 lg:max-w-none">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/dr-adnan-ahmad-portrait.webp" alt="Dr Adnan Ahmad, homeopathic doctor, at German Homoeopathic Clinic, Prayagraj" width={960} height={1200} fetchPriority="high" className="aspect-[4/5] w-full object-cover" />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-green-300">Doctor profile</p>
            <h1 id="doc-title" className="mt-2 text-[clamp(2rem,1.4rem+2.4vw,3rem)] font-extrabold leading-tight">Dr Adnan Ahmad</h1>
            <p className="mt-2 text-lg text-navy-200">Homeopathic doctor · {siteConfig.clinicName} · Prayagraj (Allahabad)</p>
            <p className="mt-5 max-w-2xl leading-relaxed text-navy-200">
              Every patient is different. First, the doctor listens to your problem and asks about your daily life. Then he makes a plan for you. Results are not the same for everyone, so come back for check-ups.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link href="/consultation" className={buttonVariants({ variant: 'inverse', size: 'lg' })}><CalendarCheck aria-hidden="true" /> Book an appointment</Link>
              <EnquirySliderButton label="Request a callback" />
            </div>
          </div>
        </div>
      </section>

      <Section tone="white" aria-labelledby="facts-title">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <SectionHeader id="facts-title" eyebrow="Checked facts" title="Doctor details" intro="We only show facts we have checked with documents. Items still being checked are marked, so you always know what is confirmed." />
            {regHref && (
              <Link href={regHref} className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-green-800 underline-offset-4 hover:underline">
                How to check any doctor’s registration <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            )}
          </div>
          <Card className="p-0">
            <dl className="divide-y divide-navy-100">
              {facts.map((f) => (
                <div key={f.label} className="flex items-center justify-between gap-4 px-6 py-4">
                  <dt className="flex items-center gap-3 text-sm font-medium text-navy-600"><f.Icon aria-hidden="true" className="h-5 w-5 text-navy-500" />{f.label}</dt>
                  <dd className="text-right">
                    {f.value ? <span className="font-semibold text-navy-950">{f.value}</span> : <Badge tone="muted"><CircleDashed aria-hidden="true" className="h-3.5 w-3.5" />Being checked</Badge>}
                  </dd>
                </div>
              ))}
            </dl>
          </Card>
        </div>
      </Section>

      <Section tone="muted" aria-labelledby="approach-title">
        <SectionHeader id="approach-title" eyebrow="What to expect" title="How consultations work" intro="What you can expect at the clinic." />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {approach.map((a) => (
            <li key={a.title}>
              <Card className="h-full">
                <IconBadge><a.Icon /></IconBadge>
                <h3 className="mt-4 text-lg font-bold text-navy-950">{a.title}</h3>
                <p className="mt-2 text-navy-600">{a.desc}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      <CTASection variant="banner" />
    </>
  );
}
