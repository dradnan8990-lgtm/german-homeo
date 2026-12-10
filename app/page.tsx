import Link from 'next/link';
import { CheckCircle, Star, MapPin, Phone, MessageCircle, ArrowRight, Shield, Award, Users, Clock } from 'lucide-react';
import { diseases } from '@/lib/diseases';
import { blogPosts } from '@/lib/blog-data';
import { siteConfig } from '@/lib/site-config';
import { telHref, waHref } from '@/lib/clinic';
import CTASection from '@/components/CTASection';
import { EnquirySliderButton } from '@/components/EnquirySliderButton';
import type { Metadata } from 'next';
import ShortsRail from '@/components/ShortsRail';
import HeroVideoShowcase, { type ShowcaseVideo } from '@/components/HeroVideoShowcase';
import { videos as allVideos, isVideoVisible, formatDuration } from '@/lib/content/videos';

const HOME_TITLE = 'Homeopathic Doctor in Prayagraj | Dr Adnan Ahmad, Mundera';
const HOME_DESCRIPTION =
  'See Dr Adnan Ahmad at German Homoeopathic Clinic in Mundera or Kareli, Prayagraj. Care for skin, hair, piles, stomach and more. Call or WhatsApp to book.';

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  alternates: { canonical: siteConfig.url },
  openGraph: { title: HOME_TITLE, description: HOME_DESCRIPTION, url: siteConfig.url },
  twitter: { title: HOME_TITLE, description: HOME_DESCRIPTION },
};

const stats = [
  { icon: Users, label: 'Clinic', value: 'Prayagraj' },
  { icon: Award, label: 'Consultation', value: 'Personal' },
  { icon: Shield, label: 'Your details', value: 'Private' },
  { icon: Clock, label: 'Visit type', value: 'In clinic' },
];

const conditions = diseases.slice(0, 12).map((d) => ({ name: d.name, slug: d.slug }));

const whyChoose = [
  { title: 'Personal Care Plan', desc: 'We listen to your problem and ask about your daily life first. Then we make a plan just for you.' },
  { title: 'Help at Every Step', desc: 'The doctor explains your plan in simple words and tells you what to do next.' },
  { title: 'Clinic Visits in Prayagraj', desc: 'Visit our clinic in Prayagraj. Call or WhatsApp us to ask for a time.' },
  { title: 'Care Made for You', desc: 'Every patient is different. Your questions and your health story guide the visit.' },
  { title: 'Honest Information', desc: 'We tell you what homeopathy can and cannot do. We also tell you when to see another doctor or go to hospital.' },
  { title: 'No Hidden Surprises', desc: 'Ask us anything about your visit, your next check-up and your choices.' },
];

const SUIT_ORDER: Record<string, number> = { educational: 0, 'needs-edit': 1, 'not-for-website': 9 };

/** YouTube videos allowed on the site (production: doctor-approved only), educational first. */
const showcaseVideos: ShowcaseVideo[] = allVideos
  .filter((v) => v.platform === 'youtube' && isVideoVisible(v))
  .sort((a, b) => SUIT_ORDER[a.suitability] - SUIT_ORDER[b.suitability])
  .map((v) => ({ slug: v.slug, platformId: v.platformId, title: v.title.replace(/ \(Hindi Video\)$/, ''), titleHi: v.titleHi, duration: formatDuration(v.durationSec) }));

export default function HomePage() {
  const waUrl = waHref(siteConfig.whatsappMessage);

  return (
    <>
      {/* Hero Section */}
      <section aria-labelledby="hero-title" className="relative bg-gradient-to-br from-gray-950 via-gray-900 to-green-950 text-white px-4 pt-8 pb-10 sm:pt-14 sm:pb-16 overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute -top-40 -right-40 h-96 w-96 rounded-full bg-green-500/10 blur-3xl" />
        <div className="relative max-w-7xl mx-auto grid lg:grid-cols-[1.05fr_1fr] gap-10 lg:gap-14 items-center">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1 text-xs sm:text-sm font-medium text-green-200 mb-5">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {siteConfig.clinicName}
            </p>
            <h1 id="hero-title" className="text-[2rem] leading-[1.1] sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight mb-4">
              Homeopathic Doctor in <span className="text-green-400">Prayagraj (Allahabad)</span>
            </h1>
            <p className="text-[15px] sm:text-lg text-gray-300 leading-relaxed mb-6 max-w-xl">
              Meet <strong className="text-white font-semibold">Dr Adnan Ahmad</strong>. He sees patients at our clinics in Mundera and Kareli. He listens to your problem, looks at your reports and explains your care in simple words.
            </p>
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-3 mb-6">
              <a href={waUrl} target="_blank" rel="noopener noreferrer" className="col-span-2 sm:col-span-1 inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-green-500 px-6 font-bold text-gray-950 shadow-lg shadow-green-900/40 transition hover:bg-green-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-300 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Book on WhatsApp
              </a>
              <EnquirySliderButton />
              <a href={telHref()} className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-white/25 px-5 font-semibold text-white transition hover:border-green-400 hover:text-green-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-300">
                <Phone className="h-5 w-5" aria-hidden="true" />
                <span>Call<span className="hidden sm:inline"> {siteConfig.phone}</span></span>
              </a>
            </div>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-300">
              {['Your details stay private', 'Bring your reports, the doctor will check them', 'Simple, clear advice'].map((t) => (
                <li key={t} className="flex items-center gap-1.5">
                  <CheckCircle className="h-4 w-4 text-green-400" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="hidden lg:block">
            {showcaseVideos.length > 0 ? (
              <HeroVideoShowcase videos={showcaseVideos} />
            ) : (
              <figure className="relative mx-auto max-w-md">
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl ring-1 ring-white/10 shadow-2xl shadow-black/40">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/images/dr-adnan-ahmad-portrait.webp" alt="Dr Adnan Ahmad, homeopathic doctor at German Homoeopathic Clinic, Prayagraj" width={960} height={1200} className="h-full w-full object-cover" fetchPriority="high" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-6">
                    <figcaption>
                      <p className="text-xl font-bold">Dr Adnan Ahmad</p>
                      <p className="text-sm text-gray-300">Homeopathic doctor · {siteConfig.clinicName}, Prayagraj</p>
                    </figcaption>
                  </div>
                </div>
                <div className="absolute -left-6 top-8 hidden xl:flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-gray-900 shadow-xl">
                  <Shield className="h-5 w-5 text-green-700" aria-hidden="true" />
                  <span className="text-sm font-semibold leading-tight">Private,<br />one-to-one visits</span>
                </div>
              </figure>
            )}
          </div>
        </div>
        <div className="relative max-w-7xl mx-auto mt-8 sm:mt-14 pt-6 sm:pt-8 border-t border-white/10">
          <ShortsRail />
        </div>
      </section>

      {/* Stats */}
      <section className="bg-green-700 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <stat.icon className="h-6 w-6 mx-auto mb-2 text-green-200" />
              <div className="text-2xl sm:text-3xl font-bold">{stat.value}</div>
              <div className="text-green-200 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Conditions Treated */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">Health Topics and Conditions</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Pick your health problem. Read about signs, causes and care in simple words.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {conditions.map((cond) => (
              <Link key={cond.slug} href={`/${cond.slug}`} className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl p-4 hover:border-green-400 hover:shadow-md transition-all group">
                <div className="h-8 w-8 bg-green-100 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-green-700 font-bold text-xs">{cond.name.charAt(0)}</span>
                </div>
                <div>
                  <span className="font-semibold text-gray-900 text-sm group-hover:text-green-700 transition-colors">{cond.name}</span>
                  <div className="text-xs text-green-600 font-medium">Learn More</div>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/diseases" className="inline-flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-xl font-semibold hover:bg-gray-800 transition-colors">
              View All Health Topics
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="/images/dr-adnan-ahmad-portrait.webp"
              alt=""
              width={960}
              height={1200}
              loading="lazy"
              className="rounded-2xl w-full max-w-md mx-auto object-cover aspect-[4/5] shadow-xl ring-1 ring-gray-200"
            />
          </div>
          <div>
            <div className="text-sm font-semibold text-green-700 uppercase tracking-wide mb-2">About the Doctor</div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Dr Adnan Ahmad{siteConfig.doctorDegree ? ` – ${siteConfig.doctorDegree}` : ''}</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Dr Adnan Ahmad is a homeopathic doctor at {siteConfig.clinicName} in Prayagraj (Allahabad). You can read more about him on the About page.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Homeopathy is not for emergencies or serious illness. Do not stop the medicines your doctor gave you. Bring your reports and medicine list when you visit.
            </p>
            <ul className="space-y-2 mb-6">
              {['A long, careful first visit', 'Bring your reports and medicine list', 'We tell you when to see another doctor', 'Your talk with the doctor stays private'].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle className="h-4 w-4 text-green-600 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/about" className="inline-flex items-center gap-2 bg-green-600 text-white px-5 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors">
              Read Full Bio <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">Why Patients Choose Dr Adnan Ahmad</h2>
            <p className="text-gray-600">Clear advice, care made for you, and help for the long run</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChoose.map((item) => (
              <div key={item.title} className="bg-white border border-gray-200 rounded-xl p-6 hover:border-green-400 hover:shadow-md transition-all">
                <Shield className="h-8 w-8 text-green-600 mb-3" />
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">How to Book a Visit</h2>
          <p className="text-gray-600 mb-10">Start in three simple steps</p>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { step: '01', title: 'Tell Us Your Concern', desc: 'Send a message, call or fill in the form. Tell us what is wrong.' },
              { step: '02', title: 'Talk to the Doctor', desc: 'Dr Adnan Ahmad will ask about your problem, your past health and your daily life.' },
              { step: '03', title: 'Follow Your Plan', desc: 'Come back for check-ups. Tell your other doctors about every medicine you take.' },
            ].map((item) => (
              <div key={item.step} className="bg-white border border-gray-200 rounded-xl p-6 relative overflow-hidden">
                <div className="text-5xl font-bold text-green-50 absolute top-2 right-3 select-none">{item.step}</div>
                <h3 className="font-bold text-gray-900 text-lg mb-2 relative">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed relative">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">Homeopathy and Health Blog</h2>
              <p className="text-gray-600">Simple health guides for patients and families</p>
            </div>
            <Link href="/blog" className="hidden sm:flex items-center gap-1 text-green-700 font-semibold hover:text-green-800 transition-colors">
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.slice(0, 3).map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:border-green-400 hover:shadow-md transition-all group">
                <div className="p-6">
                  <span className="text-xs font-semibold text-green-700 uppercase tracking-wide bg-green-50 px-2 py-1 rounded">{post.category}</span>
                  <h3 className="font-bold text-gray-900 mt-3 mb-2 leading-tight group-hover:text-green-700 transition-colors">{post.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">{post.excerpt}</p>
                  <div className="text-green-700 text-sm font-semibold mt-4 flex items-center gap-1">Read More <ArrowRight className="h-3.5 w-3.5" /></div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection variant="banner" />
    </>
  );
}
