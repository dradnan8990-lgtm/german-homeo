import type { Metadata } from 'next';
import Link from 'next/link';
import { CalendarCheck, Stethoscope, BadgeCheck, FileText, Clock, Building2, Languages, Ear, Handshake, ShieldAlert, RefreshCcw, CircleDashed, ArrowRight, ClipboardList, Siren, Quote } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';
import { doctor, publicValue } from '@/lib/clinic';
import CTASection from '@/components/CTASection';
import Breadcrumbs from '@/components/Breadcrumbs';
import { DoctorProfileSchema } from '@/components/StructuredData';
import { Section, SectionHeader, Card, IconBadge, Badge } from '@/components/ds/Section';
import { buttonVariants } from '@/components/ds/Button';
import { EnquirySliderButton } from '@/components/EnquirySliderButton';
import { liveHref } from '@/lib/content';
import { videos as allVideos, isVideoVisible, formatDuration } from '@/lib/content/videos';
import HeroVideoShowcase, { type ShowcaseVideo } from '@/components/HeroVideoShowcase';
import ShortsRail from '@/components/ShortsRail';
import { getDictionary } from '@/lib/i18n';
import { cn } from '@/lib/utils';

const SUIT_ORDER: Record<string, number> = { educational: 0, 'needs-edit': 1, 'not-for-website': 9 };

/** Doctor videos moved here from the homepage (master brief: "keep doctor video content on the About page"). */
function showcaseVideos(): ShowcaseVideo[] {
  return allVideos
    .filter((v) => v.platform === 'youtube' && isVideoVisible(v))
    .sort((a, b) => SUIT_ORDER[a.suitability] - SUIT_ORDER[b.suitability])
    .map((v) => ({ slug: v.slug, platformId: v.platformId, title: v.title.replace(/ \(Hindi Video\)$/, ''), titleHi: v.titleHi, duration: formatDuration(v.durationSec) }));
}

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
  const h = getDictionary('en').home;
  const videos = showcaseVideos();
  const warningHref = liveHref('guides', 'when-to-seek-urgent-medical-care');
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

      {/* Doctor-led video library (moved from the homepage) */}
      <Section tone="navy" aria-labelledby="videos-title">
        <SectionHeader
          id="videos-title"
          dark
          eyebrow={h.videos.eyebrow}
          title={h.videos.title}
          intro={h.videos.intro}
          action={<Link href="/videos" className={buttonVariants({ variant: 'inverseOutline', size: 'sm' })}>{h.videos.all} <ArrowRight aria-hidden="true" /></Link>}
        />
        {videos.length > 0 && (
          <div className="mx-auto max-w-4xl">
            <HeroVideoShowcase videos={videos} />
          </div>
        )}
        <div className={cn(videos.length > 0 && 'mt-12 border-t border-white/10 pt-8')}>
          <ShortsRail />
        </div>
        <p className="mt-4 text-sm text-navy-300">{h.videos.captions}</p>
      </Section>

      {/* Visit steps (moved from the homepage) */}
      <Section tone="white" aria-labelledby="steps-title">
        <SectionHeader id="steps-title" eyebrow={h.steps.eyebrow} title={h.steps.title} />
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {h.steps.items.map((s, i) => (
            <li key={s.title} className="relative rounded-2xl border border-navy-100 bg-navy-50/60 p-6">
              <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-full bg-green-700 font-display text-base font-bold text-white">{i + 1}</span>
              <h3 className="mt-4 text-lg font-bold text-navy-950"><span className="sr-only">{`Step ${i + 1}: `}</span>{s.title}</h3>
              <p className="mt-2 text-navy-600">{s.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Before your visit (moved from the homepage) */}
      <Section tone="mint" aria-labelledby="patients-title">
        <SectionHeader id="patients-title" eyebrow={h.patients.eyebrow} title={h.patients.title} />
        <div className="grid gap-5 lg:grid-cols-3">
          <Card>
            <IconBadge><ClipboardList /></IconBadge>
            <h3 className="mt-4 text-lg font-bold text-navy-950">{h.patients.bring.title}</h3>
            <ul className="mt-3 space-y-2 text-navy-700">
              {h.patients.bring.items.map((i) => (
                <li key={i} className="flex gap-2"><span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-green-600" />{i}</li>
              ))}
            </ul>
            <Link href="/consultation-checklist" className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-green-800 underline-offset-4 hover:underline">
              {h.patients.checklist} <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </Card>
          <Card className="border-red-100">
            <IconBadge className="bg-red-50 text-red-700 ring-red-100"><Siren /></IconBadge>
            <h3 className="mt-4 text-lg font-bold text-navy-950">{h.patients.safety.title}</h3>
            <p className="mt-3 text-navy-700">{h.patients.safety.body}</p>
            {warningHref && (
              <Link href={warningHref} className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-green-800 underline-offset-4 hover:underline">
                Warning signs <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            )}
          </Card>
          <Card>
            <IconBadge tone="navy"><Quote /></IconBadge>
            <h3 className="mt-4 text-lg font-bold text-navy-950">{h.patients.stories.title}</h3>
            <p className="mt-3 text-navy-700">{h.patients.stories.body}</p>
          </Card>
        </div>
      </Section>

      <CTASection variant="banner" />
    </>
  );
}
