import { notFound } from 'next/navigation';
import { ogImage } from '@/lib/og';
import type { Metadata } from 'next';
import Link from 'next/link';
import { CircleCheck as CheckCircle, CircleAlert as AlertCircle, Phone, MessageCircle, User, ChevronRight } from 'lucide-react';
import { getDiseaseBySlug, getAllSlugs, getRelatedDiseases, diseases } from '@/lib/diseases';
import { siteConfig } from '@/lib/site-config';
import { telHref, waHref } from '@/lib/clinic';
import { DISCLAIMER } from '@/lib/site-config';
import CTASection from '@/components/CTASection';
import BlogClips, { type BlogClip } from '@/components/BlogClips';
import { blogPosts } from '@/lib/blog-data';
import { videos as videoLibrary, isVideoVisible } from '@/lib/content/videos';
import LeadForm from '@/components/LeadForm';
import FAQSection from '@/components/FAQSection';
import { FAQSchema, BreadcrumbSchema, ConditionPageSchema } from '@/components/StructuredData';
import { getDiseaseReview } from '@/lib/content/disease-review';
import { STATUS_LABEL } from '@/lib/content';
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
  const reviewed = review.status === 'published' || review.status === 'approved';
  const waUrl = waHref(siteConfig.whatsappMessage);
  const guide = getConditionGuide(disease.slug);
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

  const breadcrumbs = [
    { name: 'Home', url: siteConfig.url },
    { name: 'Diseases', url: `${siteConfig.url}/diseases` },
    { name: disease.name, url: `${siteConfig.url}/${disease.slug}` },
  ];

  return (
    <>
      {reviewed && <FAQSchema faqs={faqs} />}
      <BreadcrumbSchema items={breadcrumbs} />
      <ConditionPageSchema name={disease.name} url={`${siteConfig.url}/${disease.slug}`} description={review.metaDescription || disease.metaDescription} />

      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-sm text-gray-500">
            <Link href="/" className="hover:text-green-700 transition-colors">Home</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/diseases" className="hover:text-green-700 transition-colors">Diseases</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-gray-900 font-medium">{disease.name}</span>
          </nav>
        </div>
      </div>

      {!reviewed && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 text-sm">
          <div className="max-w-7xl mx-auto px-4 py-2.5">
            {STATUS_LABEL[review.status]}: this page is being checked by a doctor for accuracy. It is general information only. Do not stop prescribed medicine, and seek urgent care for severe symptoms.{' '}
            <Link href="/guides/when-to-seek-urgent-medical-care" className="underline font-medium">Warning signs</Link>
          </div>
        </div>
      )}

      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-900 to-green-900 text-white py-12 sm:py-16 px-4">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <div className="text-sm text-green-300 font-medium uppercase tracking-wide mb-3">{disease.category.toUpperCase()} | HEALTH GUIDE</div>
            <h1 className="text-3xl sm:text-4xl font-bold leading-tight mb-3">{disease.heroTitle}</h1>
            {disease.nameHindi && (
              <p lang="hi" className="text-green-300 text-lg mb-3">{disease.nameHindi}</p>
            )}
            <p className="text-gray-300 mb-6">{disease.heroSubtitle}</p>
            <div className="flex flex-wrap gap-3">
              <a href={waUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-green-500 text-white px-5 py-3 rounded-xl font-bold hover:bg-green-400 transition-colors">
                <MessageCircle className="h-4 w-4" />
                WhatsApp Consultation
              </a>
              <a href={telHref()} className="flex items-center gap-2 border-2 border-white/30 text-white px-5 py-3 rounded-xl font-bold hover:border-green-400 transition-colors">
                <Phone className="h-4 w-4" />
                Call Now
              </a>
            </div>
          </div>
          <div>
            <LeadForm compact title="" subtitle="" defaultProblem={disease.name} />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Content */}
          <div className="lg:col-span-2 space-y-10">
            {/* Introduction */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">What Is {disease.name}? Causes and Basic Facts</h2>
              {guide ? (
                  <p className="text-gray-700 leading-relaxed text-base">{guide.intro}</p>
              ) : (
                <p className="text-gray-700 leading-relaxed text-base">{disease.introduction}</p>
              )}
            </section>

            {guide?.serious && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-5 text-red-900 text-sm leading-relaxed">
                  <strong>This is a serious or potentially serious condition.</strong> It needs diagnosis and treatment from a qualified medical doctor or specialist. This page is for education only. Do not stop or reduce prescribed medicine. In an emergency call 112.
                </div>
            )}

            {/* Symptoms */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Signs of {disease.name}</h2>
              <ul className="space-y-2">
                {disease.symptoms.map((symptom) => (
                  <li key={symptom} className="flex items-start gap-3 bg-red-50 border border-red-100 rounded-lg px-4 py-3">
                    <AlertCircle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
                    <span className="text-gray-800 text-sm">{symptom}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Causes */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Common Causes of {disease.name}</h2>
              <ul className="space-y-2">
                {disease.causes.map((cause) => (
                  <li key={cause} className="flex items-start gap-3 bg-amber-50 border border-amber-100 rounded-lg px-4 py-3">
                    <CheckCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                    <span className="text-gray-800 text-sm">{cause}</span>
                  </li>
                ))}
              </ul>
            </section>

            {guide && (
                <section className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">When to See a Doctor About {disease.name}</h2>
                    <ul className="list-disc pl-6 space-y-2 text-gray-800">
                      {guide.whenToSeeDoctor.map((x) => <li key={x}>{x}</li>)}
                    </ul>
                  </div>
                  <div className="bg-red-50 border border-red-200 rounded-xl p-5">
                    <h3 className="text-lg font-bold text-red-800 mb-3">Warning Signs: Get Urgent Medical Help</h3>
                    <ul className="list-disc pl-6 space-y-2 text-red-900 text-sm">
                      {guide.redFlags.map((x) => <li key={x}>{x}</li>)}
                    </ul>
                    <p className="text-xs text-red-800 mt-3">Emergency in India: call 112. <Link href="/guides/when-to-seek-urgent-medical-care" className="underline">More warning signs</Link></p>
                  </div>
                </section>
            )}

            {guide && (
                <section className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">How Doctors Find Out It Is {disease.name}</h2>
                    <ul className="list-disc pl-6 space-y-2 text-gray-800">{guide.diagnosis.map((x) => <li key={x}>{x}</li>)}</ul>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Usual Medical Treatment</h2>
                    <ul className="list-disc pl-6 space-y-2 text-gray-800">{guide.standardCare.map((x) => <li key={x}>{x}</li>)}</ul>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">What You Can Do at Home</h2>
                    <ul className="list-disc pl-6 space-y-2 text-gray-800">{guide.selfCare.map((x) => <li key={x}>{x}</li>)}</ul>
                  </div>
                </section>
            )}

            {guide ? (
                <section className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Homeopathy for {disease.name}: What the Proof Says</h2>
                    <div className="bg-green-50 border border-green-200 rounded-xl p-6">
                      <p className="text-gray-800 leading-relaxed">{guide.homeopathyNote}</p>
                      <p className="text-sm mt-3"><Link href="/guides/homeopathy-evidence-and-limitations" className="text-green-700 underline font-medium">Read: homeopathy evidence and limitations</Link></p>
                    </div>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">What Happens at Your Visit</h2>
                    <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
                      <p className="text-gray-800 leading-relaxed">{guide.consultation}</p>
                      <p className="text-sm mt-3"><Link href="/guides/what-to-bring-to-your-appointment" className="text-green-700 underline font-medium">What to bring to your appointment</Link></p>
                    </div>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Questions to Ask Your Doctor</h2>
                    <ul className="list-disc pl-6 space-y-2 text-gray-800">{guide.questions.map((x) => <li key={x}>{x}</li>)}</ul>
                  </div>
                </section>
            ) : (
              <>
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">How Homeopathy May Support {disease.name} Care</h2>
                  <div className="bg-green-50 border border-green-200 rounded-xl p-6">
                    <p className="text-gray-800 leading-relaxed">{disease.homeopathyHelps}</p>
                  </div>
                </section>
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Dr Adnan Ahmad’s Care Approach</h2>
                  <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
                    <p className="text-gray-800 leading-relaxed">{disease.treatmentApproach}</p>
                  </div>
                </section>
              </>
            )}

            {/* Video if available */}
            {disease.youtubeVideoId && (
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Video: {disease.name}</h2>
                <div className="aspect-video rounded-xl overflow-hidden">
                  <iframe
                    src={`https://www.youtube.com/embed/${disease.youtubeVideoId}`}
                    title={`${disease.name} Homeopathy Treatment by Dr Adnan Ahmad`}
                    allowFullScreen
                    className="w-full h-full"
                  />
                </div>
              </section>
            )}

            {topicClips.length > 0 && <BlogClips clips={topicClips.slice(0, 4)} />}

            {topicPosts.length > 0 && (
              <section aria-labelledby="topic-articles">
                <h2 id="topic-articles" className="text-2xl font-bold text-gray-900 mb-4">{disease.name}: articles and answers</h2>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {topicPosts.map((p) => (
                    <li key={p.slug}>
                      <Link href={`/blog/${p.slug}`} className="block h-full rounded-xl border border-gray-200 p-4 hover:border-green-400 hover:bg-green-50/50 transition-colors">
                        <span className="block font-semibold text-gray-900 leading-snug">{p.title}</span>
                        <span className="mt-1 block text-sm text-gray-500 line-clamp-2">{p.excerpt}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* FAQ */}
            {guide ? (
                <FAQSection faqs={faqs} title={`${disease.name} Often Asked Questions`} />
            ) : (
              <FAQSection faqs={faqs} title={`${disease.name} Often Asked Questions`} />
            )}

            {guide && (
                <section>
                  <h2 className="text-xl font-bold text-gray-900 mb-3">Sources</h2>
                  <ul className="list-disc pl-6 space-y-1 text-sm text-gray-700">
                    {guide.sources.map((src) => (
                      <li key={src.url}>
                        <a href={src.url} target="_blank" rel="noopener noreferrer" className="text-green-700 underline">{src.title}</a> – {src.publisher} (checked {src.accessed})
                      </li>
                    ))}
                  </ul>
                </section>
            )}

            {/* Disclaimer */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
              <p className="text-amber-800 text-xs leading-relaxed">{DISCLAIMER}</p>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Sticky Lead Form */}
            <div className="sticky top-24">
              <LeadForm
                title={`Book a Visit for ${disease.name}`}
                subtitle="Dr Adnan Ahmad se personalized treatment plan lein."
                defaultProblem={disease.name}
              />

              {/* Quick Contact */}
              <div className="mt-4 bg-gray-900 text-white rounded-xl p-5">
                <h3 className="font-bold mb-3">Direct Contact</h3>
                <div className="space-y-3">
                  <a href={waUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 bg-green-600 rounded-lg px-4 py-3 hover:bg-green-700 transition-colors">
                    <MessageCircle className="h-5 w-5" />
                    <div>
                      <div className="font-semibold text-sm">WhatsApp</div>
                      <div className="text-xs text-green-200">Click to start chat</div>
                    </div>
                  </a>
                  <a href={telHref()} className="flex items-center gap-3 border border-gray-700 rounded-lg px-4 py-3 hover:border-green-600 transition-colors">
                    <Phone className="h-5 w-5" />
                    <div>
                      <div className="font-semibold text-sm">{siteConfig.phone}</div>
                      <div className="text-xs text-gray-400">{siteConfig.openingHours || 'Call or message for timings'}</div>
                    </div>
                  </a>
                </div>
              </div>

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
