import { siteConfig } from '@/lib/site-config';
import { clinic, doctor, isPublic, publicValue, verifiedBranches, SITE_URL, DISPLAY_DOCTOR_NAME } from '@/lib/clinic';
import type { ContentPage } from '@/lib/content/types';
import { contentUrl } from '@/lib/content';

/**
 * Structured data rules (SCHEMA_AUDIT.md):
 *  - only verified facts from lib/clinic.ts are emitted;
 *  - no AggregateRating / Review markup (no verified review data on the site);
 *  - markup must match visible page content.
 */

export const ORG_ID = `${SITE_URL}/#org`;
export const DOCTOR_ID = `${SITE_URL}/about#doctor`;

/** The clinic's own channels, as linked on the site (see HeroVideoShowcase, shorts.ts, lib/clinic.ts). */
const SAME_AS = [
  'https://www.youtube.com/@Thehomeopath07',
  ...clinic.instagram.map((f) => f.value),
  ...clinic.listings.filter(isPublic).map((f) => f.value),
];

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

/**
 * Sitewide Organization + WebSite.
 * Street address, phone and hours are added only once they are 'verified' in lib/clinic.ts.
 */
export function OrganizationSchema() {
  const phone = publicValue(clinic.phone);
  const hours = publicValue(clinic.hours);
  const branches = verifiedBranches();
  const org: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'MedicalOrganization',
    '@id': ORG_ID,
    name: siteConfig.clinicName,
    alternateName: clinic.nameVariants,
    url: SITE_URL,
    logo: `${SITE_URL}/icon.png`,
    image: `${SITE_URL}/images/og-dr-adnan-ahmad.jpg`,
    medicalSpecialty: 'Homeopathic',
    areaServed: { '@type': 'City', name: 'Prayagraj', alternateName: 'Allahabad' },
    address: { '@type': 'PostalAddress', addressLocality: clinic.city, addressRegion: clinic.state, addressCountry: clinic.country },
    sameAs: SAME_AS,
  };
  if (phone) org.telephone = phone;
  if (hours) org.openingHours = hours;
  if (branches.length) {
    org.department = branches.map((b) => ({
      '@type': 'MedicalClinic',
      name: `${siteConfig.clinicName} – ${b.locality}`,
      address: { '@type': 'PostalAddress', streetAddress: b.address.value, addressLocality: clinic.city, addressRegion: clinic.state, addressCountry: clinic.country },
      ...(isPublic(b.phone) ? { telephone: b.phone.value } : {}),
      ...(isPublic(b.hours) ? { openingHours: b.hours.value } : {}),
    }));
  }
  const site = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: siteConfig.clinicName,
    url: SITE_URL,
    inLanguage: 'en-IN',
    publisher: { '@id': ORG_ID },
  };
  return (
    <>
      <JsonLd data={org} />
      <JsonLd data={site} />
    </>
  );
}

/** /about only: ProfilePage about the doctor. Credentials are added only once verified. */
export function DoctorProfileSchema() {
  const doc: Record<string, unknown> = {
    '@type': ['Physician', 'Person'],
    '@id': DOCTOR_ID,
    name: DISPLAY_DOCTOR_NAME,
    jobTitle: 'Homeopathic Doctor',
    medicalSpecialty: 'Homeopathic',
    worksFor: { '@id': ORG_ID },
    url: `${SITE_URL}/about`,
    image: `${SITE_URL}/images/dr-adnan-ahmad-portrait.webp`,
  };
  const qual = publicValue(doctor.qualification);
  if (qual) doc.hasCredential = { '@type': 'EducationalOccupationalCredential', credentialCategory: 'degree', name: qual };
  const inst = publicValue(doctor.institution);
  if (inst) doc.alumniOf = { '@type': 'CollegeOrUniversity', name: inst };
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        url: `${SITE_URL}/about`,
        name: `About ${DISPLAY_DOCTOR_NAME}`,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: doc,
      }}
    />
  );
}

/** Condition pages: MedicalWebPage about the condition named on the page. */
export function ConditionPageSchema({ name, url, description }: { name: string; url: string; description: string }) {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'MedicalWebPage',
        url,
        name,
        description,
        inLanguage: 'en-IN',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        publisher: { '@id': ORG_ID },
        about: { '@type': 'MedicalCondition', name },
      }}
    />
  );
}

/** Blog posts. The visible byline is the clinic's editorial team, so the author is the clinic. */
export function BlogArticleSchema({ headline, description, url, datePublished, dateModified, lang }: {
  headline: string; description: string; url: string; datePublished: string; dateModified?: string; lang?: 'en' | 'hi';
}) {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline,
        description,
        url,
        mainEntityOfPage: url,
        datePublished,
        dateModified: dateModified ?? datePublished,
        inLanguage: lang === 'hi' ? 'hi-IN' : 'en-IN',
        image: `${SITE_URL}/images/og-dr-adnan-ahmad.jpg`,
        author: { '@id': ORG_ID },
        publisher: { '@id': ORG_ID },
      }}
    />
  );
}

export function ArticleSchema({ page }: { page: ContentPage }) {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    headline: page.h1,
    description: page.metaDescription,
    url: contentUrl(page),
    inLanguage: page.language,
    dateModified: page.updatedOn,
    ...(page.publishedOn ? { datePublished: page.publishedOn } : {}),
    ...(page.reviewedOn ? { lastReviewed: page.reviewedOn } : {}),
    ...(page.medicalReviewer ? { reviewedBy: { '@type': 'Person', name: page.medicalReviewer } } : {}),
    author: { '@type': 'Organization', name: page.author },
    isPartOf: { '@id': `${SITE_URL}/#website` },
    publisher: { '@id': ORG_ID },
    citation: page.sources.map((s) => s.url),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

export function FAQSchema({ faqs }: { faqs: Array<{ question: string; answer: string }> }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function BreadcrumbSchema({ items }: { items: Array<{ name: string; url: string }> }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function VideoSchema({ name, description, url, embedUrl, thumbnailUrl, uploadDate, duration, transcript }: {
  name: string; description: string; url: string; embedUrl: string; thumbnailUrl?: string; uploadDate: string; duration?: string; transcript?: string;
}) {
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name,
    description,
    url,
    embedUrl,
    uploadDate,
    inLanguage: 'hi',
  };
  if (thumbnailUrl) data.thumbnailUrl = thumbnailUrl;
  if (duration) data.duration = duration;
  if (transcript) data.transcript = transcript;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
