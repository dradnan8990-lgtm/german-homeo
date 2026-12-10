import Link from 'next/link';
import {
  CalendarCheck, MessageCircle, Phone, ShieldCheck, FileText, HeartHandshake, MapPin, Clock, IndianRupee,
  Building2, Video, ArrowRight, BadgeCheck, CircleDashed, Stethoscope, PhoneCall, ChevronDown,
} from 'lucide-react';
import { siteConfig } from '@/lib/site-config';
import { doctor, publicValue, telHref, waHref, hasVerifiedPhone, hasVerifiedWhatsapp } from '@/lib/clinic';
import { getDictionary, type Locale } from '@/lib/i18n';
import { Section, SectionHeader, Card, IconBadge, Badge } from '@/components/ds/Section';
import { buttonVariants } from '@/components/ds/Button';
import { EnquirySliderButton } from '@/components/EnquirySliderButton';
import LeadForm from '@/components/LeadForm';
import AdCtaCards from '@/components/home/AdCtaCards';
import OurLocations from '@/components/home/OurLocations';
import ConditionDiagramCards from '@/components/home/ConditionDiagramCards';
import { FAQSchema } from '@/components/StructuredData';
import { cn } from '@/lib/utils';

/**
 * Homepage (master brief Part 8), kept short:
 * hero (H1, doctor, local, Book + WhatsApp) → ad-style contact cards → two clinic locations with maps →
 * featured health guides with medical diagrams → ways to consult → doctor intro and checked facts →
 * FAQ → final short enquiry form. Videos, visit steps and "what to bring" live on the About page.
 * The same view renders English (/) and Hindi (/hi).
 */
export default function HomeView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const h = t.home;
  const hi = locale === 'hi';
  const verifiedWa = hasVerifiedWhatsapp();
  const verifiedPhone = hasVerifiedPhone();

  const facts = [
    { label: h.credentials.labels.name, value: doctor.name.value, verified: true, Icon: Stethoscope },
    { label: h.credentials.labels.qualification, value: publicValue(doctor.qualification), Icon: BadgeCheck },
    { label: h.credentials.labels.registration, value: publicValue(doctor.registration), Icon: FileText },
    { label: h.credentials.labels.experience, value: publicValue(doctor.experienceYears), Icon: Clock },
    { label: h.credentials.labels.clinic, value: siteConfig.clinicName, verified: true, Icon: Building2 },
  ].map((f) => ({ ...f, verified: f.verified ?? Boolean(f.value) }));

  const consultHref = hi ? '/consultation?lang=hi' : '/consultation';
  const aboutHref = '/about';

  return (
    <div lang={hi ? 'hi' : undefined} className={hi ? 'font-hindi-page' : undefined}>
      <FAQSchema faqs={h.faq.items.map((f) => ({ question: f.q, answer: f.a }))} />

      {/* 1. Local SEO hero: one strong H1, doctor identity, one primary and one secondary CTA */}
      <section aria-labelledby="hero-title" className="on-dark relative overflow-hidden bg-navy-950 px-4 pb-12 pt-8 text-white sm:px-6 sm:pb-20 sm:pt-16">
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-green-500/10 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -left-24 h-80 w-80 rounded-full bg-teal-400/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-green-300">
              <MapPin aria-hidden="true" className="h-4 w-4 shrink-0" /> {h.hero.eyebrow}
            </p>
            <h1 id="hero-title" className="mt-3 text-[clamp(2.35rem,1.6rem+3.4vw,3.9rem)] font-extrabold leading-[1.04] tracking-tight text-white">
              {h.hero.title}
            </h1>
            <div className="mt-6 flex items-center gap-4 lg:hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/dr-adnan-ahmad-avatar-160.webp" alt="" width={64} height={64} className="h-16 w-16 shrink-0 rounded-full object-cover ring-2 ring-green-300/50" />
              <p className="text-sm leading-snug text-navy-300"><span className="block font-display text-lg font-bold text-white">{h.hero.photoCaption}</span>{h.hero.photoRole} · {siteConfig.clinicName}</p>
            </div>
            <p className="mt-5 max-w-xl text-[1.08rem] leading-relaxed text-navy-200 sm:text-xl">{h.hero.lead}</p>

            <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
              <Link href={consultHref} className={cn(buttonVariants({ variant: 'inverse', size: 'lg' }), 'text-lg sm:px-8')}>
                <CalendarCheck aria-hidden="true" /> {t.cta.book}
              </Link>
              {verifiedWa ? (
                <a href={waHref(siteConfig.whatsappMessage)} target="_blank" rel="noopener noreferrer" data-placement="hero" className={cn(buttonVariants({ variant: 'whatsapp', size: 'lg' }), 'text-lg sm:px-8')}>
                  <MessageCircle aria-hidden="true" /> {t.cta.whatsapp}
                </a>
              ) : (
                <EnquirySliderButton label={t.cta.callback} variant="inverseOutline" />
              )}
            </div>
            {verifiedPhone && (
              <p className="mt-5 text-navy-300">
                {hi ? 'या कॉल करें' : 'Or call'}{' '}
                <a href={telHref()} data-placement="hero" className="inline-flex min-h-[44px] items-center gap-1.5 font-display text-lg font-bold text-white underline decoration-green-300/60 underline-offset-4 hover:text-green-200">
                  <Phone aria-hidden="true" className="h-4 w-4" /> {siteConfig.phone}
                </a>
              </p>
            )}

            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-navy-200">
              {h.hero.points.map((p, i) => {
                const Icon = [ShieldCheck, FileText, HeartHandshake][i] ?? ShieldCheck;
                return <li key={p} className="flex items-center gap-2"><Icon aria-hidden="true" className="h-4 w-4 text-green-300" />{p}</li>;
              })}
            </ul>
          </div>

          <figure className="relative mx-auto hidden w-full max-w-sm lg:block">
            <div className="overflow-hidden rounded-[1.75rem] shadow-2xl shadow-black/40 ring-1 ring-white/10">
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

      {/* 2. Call / WhatsApp / Book / Callback as bold ad-style cards */}
      <Section tone="white" aria-labelledby="cta-title">
        <SectionHeader id="cta-title" eyebrow={h.cta.eyebrow} title={h.cta.title} />
        <AdCtaCards copy={h.cta} bookHref={consultHref} />
      </Section>

      {/* 3. Both clinic locations, each with its own map */}
      <Section tone="muted" aria-labelledby="locations-title">
        <SectionHeader
          id="locations-title"
          eyebrow={h.locations.eyebrow}
          title={h.locations.title}
          intro={h.locations.intro}
          action={<Link href="/clinic-locations" className={buttonVariants({ variant: 'outline', size: 'sm' })}>{h.locations.allLocations} <ArrowRight aria-hidden="true" /></Link>}
        />
        <OurLocations copy={h.locations} locale={locale} />
      </Section>

      {/* 4. Featured health guides with medical diagrams (no flat icons) */}
      <Section tone="white" aria-labelledby="conditions-title">
        <SectionHeader
          id="conditions-title"
          eyebrow={h.conditions.eyebrow}
          title={h.conditions.title}
          intro={h.conditions.intro}
          action={<Link href="/diseases" className={buttonVariants({ variant: 'outline', size: 'sm' })}>{h.conditions.all} <ArrowRight aria-hidden="true" /></Link>}
        />
        <ConditionDiagramCards locale={locale} readLabel={h.conditions.read} />
        <p className="mt-5 text-sm text-navy-600">{h.conditions.note}</p>
      </Section>

      {/* 5. Ways to consult */}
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
              <Link href={`${consultHref}${hi ? '&' : '?'}type=online`} className={cn(buttonVariants({ variant: 'outline', size: 'md', block: true }), 'mt-6 whitespace-normal text-center')}>{h.options.online.cta}</Link>
            </Card>
          </li>
        </ul>
      </Section>

      {/* 6. Doctor and clinic intro, with only checked facts */}
      <Section tone="white" aria-labelledby="about-title">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-green-700">{h.about.eyebrow}</p>
            <h2 id="about-title" className="mt-2 text-[clamp(1.6rem,1.3rem+1.4vw,2.25rem)] font-bold leading-tight text-navy-950">{h.about.title}</h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-navy-700">{h.about.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={aboutHref} className={buttonVariants({ variant: 'secondary', size: 'md' })}>{h.about.more} <ArrowRight aria-hidden="true" /></Link>
              <Link href="/policies/editorial-policy" className={buttonVariants({ variant: 'ghost', size: 'md' })}>{h.credentials.note}</Link>
            </div>
          </div>
          <Card className="p-6 sm:p-7">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-green-700">{h.credentials.eyebrow}</p>
            <h3 className="mt-1 text-xl font-bold text-navy-950">{h.credentials.title}</h3>
            <dl className="mt-4 divide-y divide-navy-100">
              {facts.map((f) => (
                <div key={f.label} className="flex items-center justify-between gap-4 py-3">
                  <dt className="flex items-center gap-3 text-sm font-medium text-navy-600"><f.Icon aria-hidden="true" className="h-5 w-5 text-navy-500" />{f.label}</dt>
                  <dd className="text-right">
                    {f.verified ? <span className="font-semibold text-navy-950">{f.value}</span> : <Badge tone="muted"><CircleDashed aria-hidden="true" className="h-3.5 w-3.5" />{h.credentials.pending}</Badge>}
                  </dd>
                </div>
              ))}
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="flex items-center gap-3 text-sm font-medium text-navy-600"><IndianRupee aria-hidden="true" className="h-5 w-5 text-navy-500" />{h.clinic.fee}</dt>
                <dd className="text-right text-sm text-navy-700">{h.clinic.feePending}</dd>
              </div>
            </dl>
          </Card>
        </div>
      </Section>

      {/* 7. FAQ: native details/summary works without JavaScript and with every screen reader */}
      <Section tone="muted" aria-labelledby="faq-title" narrow>
        <SectionHeader id="faq-title" eyebrow={h.faq.eyebrow} title={h.faq.title} />
        <div className="divide-y divide-navy-100 rounded-2xl border border-navy-100 bg-white">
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

      {/* 8. Final premium enquiry CTA with the one short form */}
      <section aria-labelledby="final-title" className="on-dark relative overflow-hidden bg-navy-950 px-4 py-14 text-white sm:px-6 sm:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-0 h-96 w-96 rounded-full bg-green-500/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1.05fr] lg:items-center">
          <div>
            <h2 id="final-title" className="text-[clamp(1.8rem,1.4rem+1.8vw,2.75rem)] font-extrabold leading-tight">{h.finalCta.title}</h2>
            <p className="mt-4 max-w-lg text-lg text-navy-200">{h.finalCta.body}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {verifiedWa && (
                <a href={waHref(siteConfig.whatsappMessage)} target="_blank" rel="noopener noreferrer" data-placement="final_cta" className={buttonVariants({ variant: 'whatsapp', size: 'lg' })}>
                  <MessageCircle aria-hidden="true" /> {t.cta.whatsapp}
                </a>
              )}
              {verifiedPhone && (
                <a href={telHref()} data-placement="final_cta" className={buttonVariants({ variant: 'inverseOutline', size: 'lg' })}>
                  <Phone aria-hidden="true" /> {siteConfig.phone}
                </a>
              )}
            </div>
          </div>
          <LeadForm idPrefix="home" placement="home_final" tone="elevated" title={t.cta.callback} subtitle={h.options.callback.body} />
        </div>
      </section>
    </div>
  );
}
