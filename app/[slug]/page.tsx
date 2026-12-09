import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { CircleCheck as CheckCircle, CircleAlert as AlertCircle, Phone, MessageCircle, User, ChevronRight } from 'lucide-react';
import { getDiseaseBySlug, getAllSlugs, getRelatedDiseases, diseases } from '@/lib/diseases';
import { siteConfig } from '@/lib/site-config';
import { DISCLAIMER } from '@/lib/site-config';
import CTASection from '@/components/CTASection';
import LeadForm from '@/components/LeadForm';
import FAQSection from '@/components/FAQSection';
import { FAQSchema, BreadcrumbSchema } from '@/components/StructuredData';

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const disease = getDiseaseBySlug(params.slug);
  if (!disease) return { title: 'Not Found' };

  return {
    title: disease.metaTitle,
    description: disease.metaDescription,
    keywords: disease.keywords,
    openGraph: {
      title: disease.metaTitle,
      description: disease.metaDescription,
      url: `${siteConfig.url}/${disease.slug}`,
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: disease.metaTitle,
      description: disease.metaDescription,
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
  const waUrl = `https://wa.me/${siteConfig.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(`Namaste Dr Adnan Ahmad ji, mujhe ${disease.name} ke liye homeopathic consultation chahiye.`)}`;

  const breadcrumbs = [
    { name: 'Home', url: siteConfig.url },
    { name: 'Diseases', url: `${siteConfig.url}/diseases` },
    { name: disease.name, url: `${siteConfig.url}/${disease.slug}` },
  ];

  return (
    <>
      <FAQSchema faqs={disease.faqs} />
      <BreadcrumbSchema items={breadcrumbs} />

      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <nav className="flex items-center gap-1 text-sm text-gray-500">
            <Link href="/" className="hover:text-green-700 transition-colors">Home</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/diseases" className="hover:text-green-700 transition-colors">Diseases</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-gray-900 font-medium">{disease.name}</span>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-900 to-green-900 text-white py-12 sm:py-16 px-4">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <div className="text-sm text-green-300 font-medium uppercase tracking-wide mb-3">{disease.category.toUpperCase()} | HOMEOPATHIC TREATMENT</div>
            <h1 className="text-3xl sm:text-4xl font-bold leading-tight mb-3">{disease.heroTitle}</h1>
            {disease.nameHindi && (
              <p className="text-green-300 text-lg mb-3">{disease.nameHindi}</p>
            )}
            <p className="text-gray-300 mb-6">{disease.heroSubtitle}</p>
            <div className="flex flex-wrap gap-3">
              <a href={waUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-green-500 text-white px-5 py-3 rounded-xl font-bold hover:bg-green-400 transition-colors">
                <MessageCircle className="h-4 w-4" />
                WhatsApp Consultation
              </a>
              <a href={`tel:${siteConfig.phone}`} className="flex items-center gap-2 border-2 border-white/30 text-white px-5 py-3 rounded-xl font-bold hover:border-green-400 transition-colors">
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
              <p className="text-gray-700 leading-relaxed text-base">{disease.introduction}</p>
            </section>

            {/* Symptoms */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{disease.name} Symptoms</h2>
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

            {/* Homeopathy Helps */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">How Homeopathy May Support {disease.name} Care</h2>
              <div className="bg-green-50 border border-green-200 rounded-xl p-6">
                <p className="text-gray-800 leading-relaxed">{disease.homeopathyHelps}</p>
              </div>
            </section>

            {/* Treatment Approach */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Dr Adnan Ahmad’s Care Approach</h2>
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
                <p className="text-gray-800 leading-relaxed">{disease.treatmentApproach}</p>
              </div>
            </section>

            {/* Video if available */}
            {disease.youtubeVideoId && (
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Video – {disease.name} Treatment</h2>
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

            {/* Patient Case */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Patient Success Story</h2>
              <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
                    <User className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">{disease.patientCase.name}</div>
                    <div className="text-sm text-gray-500">Age {disease.patientCase.age} · {disease.patientCase.city}</div>
                  </div>
                </div>
                <blockquote className="text-gray-700 leading-relaxed italic border-l-4 border-green-500 pl-4">
                  "{disease.patientCase.story}"
                </blockquote>
                <p className="text-xs text-gray-400 mt-3">* Patient ka naam privacy ke liye partially changed hai. Results individual vary kar sakte hain.</p>
              </div>
            </section>

            {/* FAQ */}
            <FAQSection faqs={disease.faqs} title={`${disease.name} Frequently Asked Questions`} />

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
                title={`${disease.name} Ke Liye Consultation`}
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
                  <a href={`tel:${siteConfig.phone}`} className="flex items-center gap-3 border border-gray-700 rounded-lg px-4 py-3 hover:border-green-600 transition-colors">
                    <Phone className="h-5 w-5" />
                    <div>
                      <div className="font-semibold text-sm">{siteConfig.phone}</div>
                      <div className="text-xs text-gray-400">Mon–Sat: 10 AM–7 PM</div>
                    </div>
                  </a>
                </div>
              </div>

              {/* Keywords / Long-tail */}
              <div className="mt-4 bg-gray-50 border border-gray-200 rounded-xl p-4">
                <h3 className="font-bold text-gray-900 text-sm mb-3">Related Searches</h3>
                <div className="flex flex-wrap gap-1.5">
                  {disease.keywords.map((kw) => (
                    <span key={kw} className="text-xs bg-white border border-gray-200 text-gray-600 px-2 py-1 rounded">
                      {kw}
                    </span>
                  ))}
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
                  {rd.nameHindi && <div className="text-xs text-gray-500">{rd.nameHindi}</div>}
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
        title={`$Book a {disease.name} Consultation`}
        subtitle="Dr Adnan Ahmad se personalized homeopathic consultation lein. Online + Offline available."
      />
    </>
  );
}
