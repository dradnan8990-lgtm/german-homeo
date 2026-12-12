import { siteConfig } from '@/lib/site-config';
import { clinic, doctor, isPublic, publicValue, verifiedBranches, SITE_URL } from '@/lib/clinic';
import type { ContentPage } from '@/lib/content/types';
import { contentUrl } from '@/lib/content';

/**
 * Structured data rules (SCHEMA_AUDIT.md):
 *  - only verified facts from lib/clinic.ts are emitted;
 *  - no AggregateRating / Review markup (no verified review data on the site);
 *  - markup must match visible page content.
 */

export function MedicalBusinessSchema() {
  const phone = publicValue(clinic.phone);
  const hours = publicValue(clinic.hours);
  const branches = verifiedBranches();
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    '@id': `${SITE_URL}/#organization`,
    name: siteConfig.clinicName,
    url: SITE_URL,
    image: `${SITE_URL}/images/og-dr-adnan-ahmad.jpg`,
    medicalSpecialty: 'Homeopathic',
    areaServed: { '@type': 'City', name: 'Prayagraj', alternateName: 'Allahabad' },
    address: {
      '@type': 'PostalAddress',
      addressLocality: clinic.city,
      addressRegion: clinic.state,
      addressCountry: clinic.country,
    },
  };
  if (phone) schema.telephone = phone;
  if (hours) schema.openingHours = hours;
  if (isPublic(doctor.name)) schema.employee = { '@id': `${SITE_URL}/#person` };
  const sameAs = [...clinic.instagram, ...clinic.listings].filter(isPublic).map((f) => f.value);
  if (sameAs.length) schema.sameAs = sameAs;
  if (branches.length) {
    schema.department = branches.map((b) => ({
      '@type': 'MedicalClinic',
      name: `${siteConfig.clinicName} – ${b.locality}`,
      address: { '@type': 'PostalAddress', streetAddress: b.address.value, addressLocality: clinic.city, addressRegion: clinic.state, addressCountry: clinic.country },
      ...(isPublic(b.phone) ? { telephone: b.phone.value } : {}),
      ...(isPublic(b.hours) ? { openingHours: b.hours.value } : {}),
    }));
  }

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

export function WebSiteSchema() {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: siteConfig.clinicName,
    inLanguage: ['en-IN', 'hi-IN'],
    publisher: { '@id': `${SITE_URL}/#organization` },
    about: [{ '@id': `${SITE_URL}/#organization` }, { '@id': `${SITE_URL}/#person` }],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

export function ProfilePageSchema() {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${SITE_URL}/about#webpage`,
    url: `${SITE_URL}/about`,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    mainEntity: { '@id': `${SITE_URL}/#person` },
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

export function PersonSchema() {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: doctor.name.value,
    jobTitle: 'Homeopathic Doctor',
    worksFor: { '@id': `${SITE_URL}/#organization` },
    url: `${SITE_URL}/about`,
    image: `${SITE_URL}/images/dr-adnan-ahmad.jpg`,
  };
  const qual = publicValue(doctor.qualification);
  if (qual) schema.hasCredential = { '@type': 'EducationalOccupationalCredential', credentialCategory: 'degree', name: qual };
  const inst = publicValue(doctor.institution);
  if (inst) schema.alumniOf = { '@type': 'CollegeOrUniversity', name: inst };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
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
    publisher: { '@id': `${SITE_URL}/#organization` },
    isPartOf: { '@id': `${SITE_URL}/#website` },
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
