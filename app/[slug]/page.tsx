import { notFound } from 'next/navigation';
import { ogImage } from '@/lib/og';
import type { Metadata } from 'next';
import Link from 'next/link';
import { CircleCheck as CheckCircle, CircleAlert as AlertCircle, Phone, MessageCircle, User, ChevronRight, CalendarCheck } from 'lucide-react';
import { getDiseaseBySlug, getAllSlugs, getRelatedDiseases, diseases } from '@/lib/diseases';
import { siteConfig } from '@/lib/site-config';
import { telHref, waHref, hasVerifiedPhone, hasVerifiedWhatsapp } from '@/lib/clinic';
import Breadcrumbs from '@/components/Breadcrumbs';
import { buttonVariants } from '@/components/ds/Button';
import { EnquirySliderButton } from '@/components/EnquirySliderButton';
import { DISCLAIMER } from '@/lib/site-config';
import CTASection from '@/components/CTASection';
import BlogClips, { type BlogClip } from '@/components/BlogClips';
import { blogPosts } from '@/lib/blog-data';
import { videos as videoLibrary, isVideoVisible } from '@/lib/content/videos';
import LeadForm from '@/components/LeadForm';
import FAQSection from '@/components/FAQSection';
import { FAQSchema, ConditionPageSchema } from '@/components/StructuredData';
import { getDiseaseReview } from '@/lib/content/disease-review';
import { liveHref } from '@/lib/content';
import { SRC } from '@/lib/content/sources';
import type { TreatmentOption } from '@/lib/content/types';
import { ReviewBox, ShortAnswer, TreatmentTable, UrgentCareBox, SafetyLine, ReferencesList, RelatedResources, splitSentences, latestCheck, isMedicallyReviewed, type RelatedItem } from '@/components/content/ArticleParts';
import { getConditionGuide } from '@/lib/content/condition-guides';

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const disease = getDiseaseBySlug(params.slug);
  if (!disease) return { title: 'Not Found' };

  const review = getDiseaseReview(disease.slug);
  return {
    title: disease.metaTitle,
    description: review.metaDescription || disease.metaDescription,
    robots: review.indexable ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: {
      title: disease.metaTitle,
      description: review.metaDescription || disease.metaDescription,
      url: `${siteConfig.url}/${disease.slug}`,
      type: 'article',
      images: [ogImage(disease.heroTitle, 'Health Guide')],
    },
    twitter: {
      card: 'summary_large_image',
      title: disease.metaTitle,
      description: review.metaDescription || disease.metaDescription,
      images: [ogImage(disease.heroTitle, 'Health Guide').url],
    },
    alternates: {
      canonical: `${siteConfig.url}/${disease.slug}`,
    },
  };
}

export default function DiseasePage({ params }: { params: { slug: string } }) {
  const disease = getDiseaseBySlug(params.slug);
  if (!disease) notFound();

  const relatedDiseases = getRelatedDiseases(disease.relatedDiseases);
  const review = getDiseaseReview(disease.slug);
  const guide = getConditionGuide(disease.slug);
  // A page counts as reviewed only when a named reviewer and a date are recorded.
  const reviewRecord = {
    author: review.author ?? `${siteConfig.clinicName} editorial team`,
    medicalReviewer: review.reviewedBy,
    reviewedOn: review.reviewedOn,
    nextReviewDue: review.nextReviewDue,
    updatedOn: guide ? latestCheck(guide.sources) : undefined,
  };
  const reviewed = isMedicallyReviewed(reviewRecord) && (review.status === 'published' || review.status === 'approved');
  const [derivedShort, derivedRest] = splitSentences(guide?.intro ?? disease.introduction, 2);
  const shortAnswer = guide?.shortAnswer ?? derivedShort;
  const introRest = guide?.shortAnswer ? guide.intro : derivedRest;
  const homeopathyRow: TreatmentOption = {
    option: 'Homeopathy',
    detail: 'Some people choose it alongside usual care. It should not replace it.',
    evidence: 'little',
    sourceUrl: guide?.sources.some((x) => x.url === SRC.nhmrc.url) ? SRC.nhmrc.url : undefined,
  };
  const treatmentRows: TreatmentOption[] = guide
    ? guide.treatments ?? [...guide.standardCare.map((x): TreatmentOption => ({ option: x, evidence: 'unrated' })), homeopathyRow]
    : [];
  const evidenceHref = liveHref('guides', 'homeopathy-evidence-and-limitations');
  const urgentHref = liveHref('guides', 'when-to-seek-urgent-medical-care');
  const bringHref = liveHref('guides', 'what-to-bring-to-your-appointment');
  const firstVisitHref = liveHref('guides', 'first-homeopathy-consultation');
  const relatedItems: RelatedItem[] = [
    { href: '/diseases', label: 'All health topics', kind: 'Hub' },
    ...(evidenceHref ? [{ href: evidenceHref, label: 'Homeopathy: evidence and limits', kind: 'Evidence' }] : []),
    firstVisitHref
      ? { href: firstVisitHref, label: 'Your first homeopathy visit', kind: 'First visit' }
      : { href: '/consultation-checklist', label: 'First-visit checklist', kind: 'First visit' },
    { href: '/videos', label: 'Videos by Dr Adnan Ahmad', kind: 'Video' },
  ];
  const waUrl = waHref(siteConfig.whatsappMessage);
  const faqs = guide ? guide.faqs : disease.faqs;
  // Topic cluster: articles that link to this condition, and their clips (Shorts, or videos visible on the site).
  const topicPosts = blogPosts.filter((p) => p.relatedDiseases.includes(disease.slug)).slice(0, 8);
  const topicClips: BlogClip[] = [];
  for (const c of topicPosts.flatMap((p) => p.clips ?? [])) {
    if (topicClips.some((x) => x.id === c.id)) continue;
    const v = videoLibrary.find((x) => x.platformId === c.id);
    if (c.short) topicClips.push(c);
    else if (v && isVideoVisible(v)) topicClips.push({ ...c, videoPage: `/videos/${v.slug}` });
  }

  return (
    <>
      {reviewed && <FAQSchema faqs={faqs} />}
      <ConditionPageSchema name={disease.name} url={`${siteConfig.url}/${disease.slug}`} description={review.metaDescription || disease.metaDescription} />

      <Breadcrumbs items={[{ name: 'Health topics', path: '/diseases' }, { name: disease.name, path: `/${disease.slug}` }]} />

      {/* Hero */}
      <section className="on-dark bg-navy-950 px-4 py-12 text-white sm:px-6 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-green-300">Health guide · {disease.category}</p>
            <h1 className="text-[clamp(1.9rem,1.4rem+2vw,2.75rem)] font-extrabold leading-tight">{disease.heroTitle}</h1>
            {disease.nameHindi && <p lang="hi" className="mt-2 text-lg text-green-200">{disease.nameHindi}</p>}
            <p className="mt-4 text-lg leading-relaxed text-navy-200">{disease.heroSubtitle}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href="/consultation" className={buttonVariants({ variant: 'inverse', size: 'lg' })}><CalendarCheck aria-hidden="true" /> Book an appointment</Link>
              <EnquirySliderButton label="Request a callback" />
              {hasVerifiedWhatsapp() && (
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: 'whatsapp', size: 'lg' })}><MessageCircle aria-hidden="true" /> WhatsApp us</a>
              )}
              {hasVerifiedPhone() && (
                <a href={telHref()} className={buttonVariants({ variant: 'inverseOutline', size: 'lg' })}><Phone aria-hidden="true" /> {siteConfig.phone}</a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Content: the 14-part article standard, in order */}
          <div className="lg:col-span-2 space-y-10">
            {/* 2. Review box */}
            <ReviewBox record={reviewRecord} />

            {/* 3. Short answer */}
            <ShortAnswer>{shortAnswer}</ShortAnswer>

            {/* 4. Introduction */}
            {introRest && (
              <section aria-labelledby="intro">
                <h2 id="intro" className="text-2xl font-bold text-navy-950 mb-4">What Is {disease.name}?</h2>
                <p className="text-navy-700 leading-relaxed text-base">{introRest}</p>
              </section>
            )}

            {guide?.serious && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-5 text-red-900 text-sm leading-relaxed">
                <strong>This is a serious or potentially serious condition.</strong> It needs diagnosis and treatment from a qualified medical doctor or specialist. This page is for education only. Do not stop or reduce prescribed medicine. In an emergency call 112.
              </div>
            )}

            {/* 5. Causes and risk factors */}
            <section aria-labelledby="causes">
              <h2 id="causes" className="text-2xl font-bold text-navy-950 mb-4">Common Causes of {disease.name}</h2>
              <ul className="space-y-2">
                {disease.causes.map((cause) => (
                  <li key={cause} className="flex items-start gap-3 bg-navy-50 border border-navy-100 rounded-lg px-4 py-3">
                    <CheckCircle className="h-5 w-5 text-navy-500 shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-navy-800 text-sm">{cause}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 6. Symptoms */}
            <section aria-labelledby="symptoms">
              <h2 id="symptoms" className="text-2xl font-bold text-navy-950 mb-4">Signs of {disease.name}</h2>
              <ul className="space-y-2">
                {disease.symptoms.map((symptom) => (
                  <li key={symptom} className="flex items-start gap-3 bg-white border border-navy-100 rounded-lg px-4 py-3">
                    <AlertCircle className="h-5 w-5 text-green-700 shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-navy-800 text-sm">{symptom}</span>
                  </li>
                ))}
              </ul>
              {guide && (
                <div className="mt-6">
                  <h3 className="text-lg font-bold text-navy-950 mb-3">When to see a doctor</h3>
                  <ul className="list-disc pl-6 space-y-2 text-navy-800">
                    {guide.whenToSeeDoctor.map((x) => <li key={x}>{x}</li>)}
                  </ul>
                </div>
              )}
            </section>

            {/* 7. Diagnosis and tests */}
            {guide && (
              <section aria-labelledby="diagnosis">
                <h2 id="diagnosis" className="text-2xl font-bold text-navy-950 mb-4">How Doctors Find Out It Is {disease.name}</h2>
                <ul className="list-disc pl-6 space-y-2 text-navy-800">{guide.diagnosis.map((x) => <li key={x}>{x}</li>)}</ul>
              </section>
            )}

            {/* 8. Treatment options and evidence */}
            {guide ? (
              <div className="space-y-6">
                <TreatmentTable
                  id="treatment"
                  title={`Treatment Options for ${disease.name} and the Evidence`}
                  rows={treatmentRows}
                  note={<p>Homeopathy is listed last because proven care comes first. Use it, if you choose it, alongside the care your doctor gives you.</p>}
                />
                <div className="bg-green-50/70 border border-green-200 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-navy-950 mb-2">Homeopathy for {disease.name}: what the proof says</h3>
                  <p className="text-navy-800 leading-relaxed">{guide.homeopathyNote}</p>
                  {evidenceHref && <p className="text-sm mt-3"><Link href={evidenceHref} className="text-green-700 underline font-medium">Read: homeopathy evidence and limitations</Link></p>}
                </div>
              </div>
            ) : (
              <>
                <section>
                  <h2 className="text-2xl font-bold text-navy-950 mb-4">How Homeopathy May Support {disease.name} Care</h2>
                  <div className="bg-green-50 border border-green-200 rounded-xl p-6">
                    <p className="text-navy-800 leading-relaxed">{disease.homeopathyHelps}</p>
                  </div>
                </section>
                <section>
                  <h2 className="text-2xl font-bold text-navy-950 mb-4">Dr Adnan Ahmad’s Care Approach</h2>
                  <div className="bg-navy-50 border border-navy-100 rounded-xl p-6">
                    <p className="text-navy-800 leading-relaxed">{disease.treatmentApproach}</p>
                  </div>
                </section>
              </>
            )}

            {/* 9. Urgent care box */}
            <UrgentCareBox items={guide?.redFlags} title={guide ? "Warning signs: get medical help quickly if…" : undefined} moreHref={urgentHref} />

            {/* 10. Prevention and self-care */}
            {guide && (
              <section aria-labelledby="self-care">
                <h2 id="self-care" className="text-2xl font-bold text-navy-950 mb-4">What You Can Do at Home</h2>
                <ul className="list-disc pl-6 space-y-2 text-navy-800">{guide.selfCare.map((x) => <li key={x}>{x}</li>)}</ul>
              </section>
            )}

            {guide && (
              <section aria-labelledby="visit" className="space-y-6">
                <div>
                  <h2 id="visit" className="text-2xl font-bold text-navy-950 mb-4">What Happens at Your Visit</h2>
                  <div className="bg-navy-50 border border-navy-100 rounded-xl p-6">
                    <p className="text-navy-800 leading-relaxed">{guide.consultation}</p>
                    {bringHref && <p className="text-sm mt-3"><Link href={bringHref} className="text-green-700 underline font-medium">What to bring to your appointment</Link></p>}
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-navy-950 mb-3">Questions to ask your doctor</h3>
                  <ul className="list-disc pl-6 space-y-2 text-navy-800">{guide.questions.map((x) => <li key={x}>{x}</li>)}</ul>
                </div>
              </section>
            )}

            {/* 11. Safety line */}
            <SafetyLine />

            {/* Video if available */}
            {disease.youtubeVideoId && (
              <section aria-labelledby="video">
                <h2 id="video" className="text-2xl font-bold text-navy-950 mb-4">Video: {disease.name}</h2>
                <div className="aspect-video rounded-xl overflow-hidden">
                  <iframe
                    src={`https://www.youtube.com/embed/${disease.youtubeVideoId}?cc_load_policy=1&cc_lang_pref=hi`}
                    title={`${disease.name}: video by Dr Adnan Ahmad`}
                    loading="lazy"
                    allowFullScreen
                    className="w-full h-full"
                  />
                </div>
              </section>
            )}

            {topicClips.length > 0 && <BlogClips clips={topicClips.slice(0, 4)} />}

            {/* 12. FAQs */}
            <FAQSection faqs={faqs} title={`${disease.name} Often Asked Questions`} />

            {/* 13. References */}
            {guide && <ReferencesList sources={guide.sources} />}

            {/* 14. Related resources */}
            <RelatedResources items={relatedItems} />

            {topicPosts.length > 0 && (
              <section aria-labelledby="topic-articles">
                <h2 id="topic-articles" className="text-xl font-bold text-navy-950 mb-4">{disease.name}: articles and answers</h2>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {topicPosts.map((p) => (
                    <li key={p.slug}>
                      <Link href={`/blog/${p.slug}`} className="block h-full rounded-xl border border-navy-100 p-4 hover:border-green-400 hover:bg-green-50/50 transition-colors">
                        <span className="block font-semibold text-navy-950 leading-snug">{p.title}</span>
                        <span className="mt-1 block text-sm text-navy-600 line-clamp-2">{p.excerpt}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Disclaimer */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
              <p className="text-amber-900 text-xs leading-relaxed">{DISCLAIMER}</p>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Sticky Lead Form */}
            <div className="sticky top-24">
              <LeadForm
                idPrefix="side"
                placement="condition_sidebar"
                title={`Ask about ${disease.name}`}
                subtitle="Leave your number. The clinic will call you back."
                defaultProblem={disease.name}
              />

              <div className="mt-4"><CTASection variant="compact" title="Other ways to book" subtitle="Ask for a callback, or book a full appointment." /></div>
            </div>
          </div>
        </div>

        {/* Related Diseases */}
        {relatedDiseases.length > 0 && (
          <section className="mt-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Conditions</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedDiseases.map((rd) => (
                <Link key={rd.slug} href={`/${rd.slug}`} className="bg-white border border-gray-200 rounded-xl p-4 hover:border-green-400 hover:shadow-md transition-all group">
                  <div className="font-semibold text-gray-900 group-hover:text-green-700 transition-colors mb-1">{rd.name}</div>
                  {rd.nameHindi && <div lang="hi" className="text-xs text-gray-500">{rd.nameHindi}</div>}
                  <div className="text-xs text-green-600 font-medium mt-2">Read More →</div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* CTA Banner */}
      <CTASection
        variant="banner"
        title={`Ask About a ${disease.name} Visit`}
        subtitle="Appointment availability ke liye clinic se sampark karein. Apni reports aur dawaiyon ki list saath layein."
      />
    </>
  );
}
