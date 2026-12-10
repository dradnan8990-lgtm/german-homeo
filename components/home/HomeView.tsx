import Link from 'next/link';
import {
  CalendarCheck, PhoneCall, MessageCircle, Phone, ShieldCheck, FileText, HeartHandshake, MapPin, Clock, IndianRupee,
  Languages, Building2, Video, ArrowRight, ClipboardList, Siren, Quote, BadgeCheck, CircleDashed, Stethoscope,
  Scissors, Sparkles, Droplets, Brain, Wind, Baby, Bone, Activity, Smile, HeartPulse, Flower2, ChevronDown,
} from 'lucide-react';
import { siteConfig } from '@/lib/site-config';
import { doctor, publicValue, telHref, waHref, hasVerifiedPhone, hasVerifiedWhatsapp } from '@/lib/clinic';
import { diseases } from '@/lib/diseases';
import { getDictionary, type Locale } from '@/lib/i18n';
import { videos as allVideos, isVideoVisible, formatDuration } from '@/lib/content/videos';
import { Section, SectionHeader, Card, IconBadge, Badge } from '@/components/ds/Section';
import { buttonVariants } from '@/components/ds/Button';
import { EnquirySliderButton } from '@/components/EnquirySliderButton';
import HeroVideoShowcase, { type ShowcaseVideo } from '@/components/HeroVideoShowcase';
import ShortsRail from '@/components/ShortsRail';
import LeadForm from '@/components/LeadForm';
import { FAQSchema } from '@/components/StructuredData';
import { cn } from '@/lib/utils';
import { liveHref } from '@/lib/content';

const CATEGORY: Record<string, { en: string; hi: string; Icon: typeof Scissors }> = {
  hair: { en: 'Hair and scalp', hi: 'बाल और सिर की त्वचा', Icon: Scissors },
  skin: { en: 'Skin', hi: 'त्वचा', Icon: Sparkles },
  digestive: { en: 'Stomach and digestion', hi: 'पेट और पाचन', Icon: Activity },
  urinary: { en: 'Kidney and urine', hi: 'किडनी और पेशाब', Icon: Droplets },
  hormonal: { en: 'Hormones', hi: 'हार्मोन', Icon: Flower2 },
  metabolic: { en: 'Thyroid, sugar and weight', hi: 'थायरॉइड, शुगर और वज़न', Icon: HeartPulse },
  respiratory: { en: 'Breathing and allergy', hi: 'साँस और एलर्जी', Icon: Wind },
  neurological: { en: 'Headache and nerves', hi: 'सिरदर्द और नसें', Icon: Brain },
  musculoskeletal: { en: 'Joints and bones', hi: 'जोड़ और हड्डियाँ', Icon: Bone },
  paediatric: { en: 'Children', hi: 'बच्चे', Icon: Baby },
  mental: { en: 'Mind and sleep', hi: 'मन और नींद', Icon: Smile },
  general: { en: 'General health', hi: 'आम सेहत', Icon: Stethoscope },
  sexual: { en: 'Men’s and women’s health', hi: 'पुरुष और महिला स्वास्थ्य', Icon: HeartHandshake },
};

const SUIT_ORDER: Record<string, number> = { educational: 0, 'needs-edit': 1, 'not-for-website': 9 };

function showcaseVideos(): ShowcaseVideo[] {
  return allVideos
    .filter((v) => v.platform === 'youtube' && isVideoVisible(v))
    .sort((a, b) => SUIT_ORDER[a.suitability] - SUIT_ORDER[b.suitability])
    .map((v) => ({ slug: v.slug, platformId: v.platformId, title: v.title.replace(/ \(Hindi Video\)$/, ''), titleHi: v.titleHi, duration: formatDuration(v.durationSec) }));
}

/**
 * Homepage, in the order patients need it:
 * intro → book → checked credentials → clinic → ways to consult → health topics → videos →
 * how it works → patient info → FAQ → contact. (Header and footer come from the layout.)
 * The same view renders English (/) and Hindi (/hi).
 */
export default function HomeView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const h = t.home;
  const hi = locale === 'hi';
  const videos = showcaseVideos();
  const verifiedWa = hasVerifiedWhatsapp();
  const verifiedPhone = hasVerifiedPhone();

  const facts = [
    { label: h.credentials.labels.name, value: doctor.name.value, verified: true, Icon: Stethoscope },
    { label: h.credentials.labels.qualification, value: publicValue(doctor.qualification), Icon: BadgeCheck },
    { label: h.credentials.labels.registration, value: publicValue(doctor.registration), Icon: FileText },
    { label: h.credentials.labels.experience, value: publicValue(doctor.experienceYears), Icon: Clock },
    { label: h.credentials.labels.clinic, value: siteConfig.clinicName, verified: true, Icon: Building2 },
  ].map((f) => ({ ...f, verified: f.verified ?? Boolean(f.value) }));

  const categories = Array.from(new Set(diseases.map((d) => d.category)))
    .map((key) => ({ key, ...(CATEGORY[key] ?? CATEGORY.general), items: diseases.filter((d) => d.category === key) }))
    .sort((a, b) => b.items.length - a.items.length)
    .slice(0, 8);

  const consultHref = hi ? '/consultation?lang=hi' : '/consultation';
  const warningHref = hi ? liveHref('hi', 'turant-hospital-kab-jaayein') ?? liveHref('guides', 'when-to-seek-urgent-medical-care') : liveHref('guides', 'when-to-seek-urgent-medical-care');

  return (
    <div lang={hi ? 'hi' : undefined} className={hi ? 'font-hindi-page' : undefined}>
      <FAQSchema faqs={h.faq.items.map((f) => ({ question: f.q, answer: f.a }))} />

      {/* 2 + 3. Doctor introduction and primary consultation CTA */}
      <section aria-labelledby="hero-title" className="on-dark relative overflow-hidden bg-navy-950 px-4 pb-14 pt-10 text-white sm:px-6 sm:pb-20 sm:pt-16">
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 bg-[radial-gradient(60%_60%_at_70%_40%,rgba(31,157,112,0.18),transparent)] lg:block" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-3 py-1.5 text-sm font-medium text-green-200 ring-1 ring-white/10">
              <MapPin aria-hidden="true" className="h-4 w-4" /> {h.hero.eyebrow}
            </p>
            <h1 id="hero-title" className="text-[clamp(2rem,1.4rem+2.6vw,3.25rem)] font-extrabold leading-[1.08] text-white">
              {h.hero.title}
            </h1>
            <div className="mt-6 flex items-center gap-4 lg:hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/dr-adnan-ahmad-avatar-160.webp" alt="" width={72} height={72} className="h-[72px] w-[72px] shrink-0 rounded-full object-cover ring-2 ring-green-300/40" />
              <p className="text-sm text-navy-300"><span className="block font-display text-lg font-bold text-white">{h.hero.photoCaption}</span>{h.hero.photoRole} · {siteConfig.clinicName}</p>
            </div>
            <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-navy-200 sm:text-lg">{h.hero.lead}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href={consultHref} className={buttonVariants({ variant: 'inverse', size: 'lg' })}>
                <CalendarCheck aria-hidden="true" /> {t.cta.book}
              </Link>
              <EnquirySliderButton label={t.cta.callback} variant="inverseOutline" />
              {verifiedWa && (
                <a href={waHref(siteConfig.whatsappMessage)} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: 'whatsapp', size: 'lg' })}>
                  <MessageCircle aria-hidden="true" /> {t.cta.whatsapp}
                </a>
              )}
              {verifiedPhone && (
                <a href={telHref()} className={buttonVariants({ variant: 'inverseOutline', size: 'lg' })}>
                  <Phone aria-hidden="true" /> {siteConfig.phone}
                </a>
              )}
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-navy-200">
              {h.hero.points.map((p, i) => {
                const Icon = [ShieldCheck, FileText, HeartHandshake][i] ?? ShieldCheck;
                return (
                  <li key={p} className="flex items-center gap-2"><Icon aria-hidden="true" className="h-4 w-4 text-green-300" />{p}</li>
                );
              })}
            </ul>
          </div>

          <figure className="relative mx-auto hidden w-full max-w-sm lg:block">
            <div className="overflow-hidden rounded-[1.75rem] ring-1 ring-white/10 shadow-2xl shadow-black/40">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <picture>
                {/* Phones never download the large portrait: they get a 1px placeholder, desktop gets the photo. */}
                <source media="(min-width: 1024px)" srcSet="/images/dr-adnan-ahmad-portrait.webp" />
                <img src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt={h.hero.photoAlt} width={960} height={1200} fetchPriority="high" decoding="async" className="aspect-[4/5] w-full object-cover" />
              </picture>
            </div>
            <figcaption className="absolute inset-x-4 bottom-4 rounded-2xl bg-navy-950/85 px-5 py-4 backdrop-blur">
              <span className="block font-display text-lg font-bold text-white">{h.hero.photoCaption}</span>
              <span className="block text-sm text-navy-300">{h.hero.photoRole} · {siteConfig.clinicName}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 4 + 5. Checked credentials and clinic information */}
      <Section tone="white" aria-labelledby="facts-title">
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-green-700">{h.credentials.eyebrow}</p>
            <h2 id="facts-title" className="mt-2 text-2xl font-bold text-navy-950">{h.credentials.title}</h2>
            <p className="mt-2 text-navy-600">{h.credentials.intro}</p>
            <dl className="mt-6 divide-y divide-navy-100">
              {facts.map((f) => (
                <div key={f.label} className="flex items-center justify-between gap-4 py-3.5">
                  <dt className="flex items-center gap-3 text-sm font-medium text-navy-600"><f.Icon aria-hidden="true" className="h-5 w-5 text-navy-500" />{f.label}</dt>
                  <dd className="text-right">
                    {f.verified ? (
                      <span className="font-semibold text-navy-950">{f.value}</span>
                    ) : (
                      <Badge tone="muted"><CircleDashed aria-hidden="true" className="h-3.5 w-3.5" />{h.credentials.pending}</Badge>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <Link href="/policies/editorial-policy" className="mt-5 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-green-800 underline-offset-4 hover:underline">
              {h.credentials.note} <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </Card>

          <Card className="p-6 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-green-700">{h.clinic.eyebrow}</p>
            <h2 className="mt-2 text-2xl font-bold text-navy-950">{h.clinic.title}</h2>
            <p className="mt-2 text-navy-600">{h.clinic.intro}</p>
            <dl className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <div className="relative min-h-[44px] pl-14">
                <dt className="text-sm font-medium text-navy-600"><IconBadge className="absolute left-0 top-0"><MapPin /></IconBadge>{h.clinic.areas}</dt>
                <dd className="mt-0.5 font-semibold text-navy-950">{h.clinic.areaList.join(hi ? ', ' : ' and ')}, {hi ? 'प्रयागराज' : 'Prayagraj'}</dd>
              </div>
              <div className="relative min-h-[44px] pl-14">
                <dt className="text-sm font-medium text-navy-600"><IconBadge className="absolute left-0 top-0"><Clock /></IconBadge>{h.clinic.hours}</dt>
                <dd className="mt-0.5 text-navy-900">{siteConfig.openingHours || h.clinic.hoursPending}</dd>
              </div>
              <div className="relative min-h-[44px] pl-14">
                <dt className="text-sm font-medium text-navy-600"><IconBadge className="absolute left-0 top-0"><IndianRupee /></IconBadge>{h.clinic.fee}</dt>
                <dd className="mt-0.5 text-navy-900">{h.clinic.feePending}</dd>
              </div>
              <div className="relative min-h-[44px] pl-14">
                <dt className="text-sm font-medium text-navy-600"><IconBadge className="absolute left-0 top-0"><Languages /></IconBadge>{h.clinic.languages}</dt>
                <dd className="mt-0.5 text-navy-900">{h.clinic.languagesValue}</dd>
              </div>
            </dl>
            <Link href="/clinic-locations" className={cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'mt-6')}>
              {h.clinic.locations} <ArrowRight aria-hidden="true" />
            </Link>
          </Card>
        </div>
      </Section>

      {/* 6. Consultation options */}
      <Section tone="muted" aria-labelledby="options-title">
        <SectionHeader id="options-title" eyebrow={h.options.eyebrow} title={h.options.title} intro={h.options.intro} />
        <ul className="grid gap-5 md:grid-cols-3">
          <li>
            <Card interactive className="flex h-full flex-col">
              <IconBadge><Building2 /></IconBadge>
              <h3 className="mt-4 text-lg font-bold text-navy-950">{h.options.clinic.title}</h3>
              <p className="mt-2 flex-1 text-navy-600">{h.options.clinic.body}</p>
              <Link href={consultHref} className={cn(buttonVariants({ variant: 'primary', size: 'md', block: true }), 'mt-6')}>{h.options.clinic.cta}</Link>
            </Card>
          </li>
          <li>
            <Card interactive className="flex h-full flex-col">
              <IconBadge tone="teal"><PhoneCall /></IconBadge>
              <h3 className="mt-4 text-lg font-bold text-navy-950">{h.options.callback.title}</h3>
              <p className="mt-2 flex-1 text-navy-600">{h.options.callback.body}</p>
              <EnquirySliderButton label={h.options.callback.cta} variant="outline" size="md" block className="mt-6" />
            </Card>
          </li>
          <li>
            <Card interactive className="flex h-full flex-col">
              <div className="flex items-start justify-between gap-3">
                <IconBadge tone="navy"><Video /></IconBadge>
                <Badge tone="amber">{h.options.online.badge}</Badge>
              </div>
              <h3 className="mt-4 text-lg font-bold text-navy-950">{h.options.online.title}</h3>
              <p className="mt-2 flex-1 text-navy-600">{h.options.online.body}</p>
              <Link href={`${consultHref}${hi ? '&' : '?'}type=online#eligibility`} className={cn(buttonVariants({ variant: 'outline', size: 'md', block: true }), 'mt-6 whitespace-normal text-center')}>{h.options.online.cta}</Link>
            </Card>
          </li>
        </ul>
      </Section>

      {/* 7. Health education categories */}
      <Section tone="white" aria-labelledby="topics-title">
        <SectionHeader
          id="topics-title"
          eyebrow={h.topics.eyebrow}
          title={h.topics.title}
          intro={h.topics.intro}
          action={<Link href="/diseases" className={buttonVariants({ variant: 'outline', size: 'sm' })}>{h.topics.all} <ArrowRight aria-hidden="true" /></Link>}
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => (
            <li key={c.key}>
              <Card className="h-full p-5">
                <div className="flex items-center gap-3">
                  <IconBadge><c.Icon /></IconBadge>
                  <div>
                    <h3 className="font-bold leading-snug text-navy-950">{hi ? c.hi : c.en}</h3>
                    <p className="text-sm text-navy-600">{h.topics.topicsCount(c.items.length)}</p>
                  </div>
                </div>
                <ul className="mt-4 space-y-0.5">
                  {c.items.slice(0, 3).map((d) => (
                    <li key={d.slug}>
                      <Link href={`/${d.slug}`} className="group flex min-h-[40px] items-center justify-between gap-2 rounded-lg px-2 text-[0.95rem] text-navy-800 hover:bg-green-50 hover:text-green-800">
                        <span>{hi && d.nameHindi ? <span lang="hi">{d.nameHindi}</span> : d.name}</span>
                        <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-navy-400 group-hover:text-green-700" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      {/* 8. Doctor-led video library */}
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

      {/* 9. How consultation works */}
      <Section tone="white" aria-labelledby="steps-title">
        <SectionHeader id="steps-title" eyebrow={h.steps.eyebrow} title={h.steps.title} />
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {h.steps.items.map((s, i) => (
            <li key={s.title} className="relative rounded-2xl border border-navy-100 bg-navy-50/60 p-6">
              <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-full bg-green-700 font-display text-base font-bold text-white">{i + 1}</span>
              <h3 className="mt-4 text-lg font-bold text-navy-950"><span className="sr-only">{hi ? `क़दम ${i + 1}: ` : `Step ${i + 1}: `}</span>{s.title}</h3>
              <p className="mt-2 text-navy-600">{s.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* 10. Patient information and genuine testimonials */}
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
                {hi ? 'ख़तरे के संकेत' : 'Warning signs'} <ArrowRight aria-hidden="true" className="h-4 w-4" />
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

      {/* 11. FAQ: native details/summary works without JavaScript and with every screen reader */}
      <Section tone="white" aria-labelledby="faq-title" narrow>
        <SectionHeader id="faq-title" eyebrow={h.faq.eyebrow} title={h.faq.title} />
        <div className="divide-y divide-navy-100 rounded-2xl border border-navy-100">
          {h.faq.items.map((f) => (
            <details key={f.q} className="group px-5 sm:px-6">
              <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold text-navy-950 [&::-webkit-details-marker]:hidden">
                <h3 className="text-base sm:text-lg">{f.q}</h3>
                <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 text-navy-500 transition-transform group-open:rotate-180" />
              </summary>
              <p className="pb-5 leading-relaxed text-navy-700">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      {/* 12. Contact and location */}
      <Section tone="muted" aria-labelledby="contact-title">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <div>
            <SectionHeader id="contact-title" eyebrow={h.contact.eyebrow} title={h.contact.title} intro={h.contact.intro} />
            <ul className="space-y-4">
              <li className="flex gap-3">
                <IconBadge><MapPin /></IconBadge>
                <div>
                  <p className="font-semibold text-navy-950">{siteConfig.clinicName}</p>
                  <p className="text-navy-700">{h.clinic.areaList.join(hi ? ', ' : ' · ')}</p>
                  <p className="text-navy-700">{h.contact.city}</p>
                  <p className="mt-1 text-sm text-navy-600">{h.contact.mapPending}</p>
                </div>
              </li>
              <li className="flex gap-3">
                <IconBadge><Clock /></IconBadge>
                <p className="self-center text-navy-700">{siteConfig.openingHours || h.clinic.hoursPending}</p>
              </li>
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href={consultHref} className={buttonVariants({ variant: 'primary', size: 'lg' })}><CalendarCheck aria-hidden="true" /> {t.cta.book}</Link>
              <Link href="/contact" className={buttonVariants({ variant: 'outline', size: 'lg' })}>{t.nav.contact}</Link>
            </div>
          </div>
          <LeadForm idPrefix="home" placement="home_contact" title={t.cta.callback} subtitle={h.options.callback.body} />
        </div>
      </Section>
    </div>
  );
}
