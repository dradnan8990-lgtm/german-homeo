import { ogImage } from '@/lib/og';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ChevronRight, AlertTriangle, Info, ShieldAlert, BookOpen } from 'lucide-react';
import type { Block, ContentPage } from '@/lib/content/types';
import { contentPath, contentUrl, isIndexable, isLive, isUnreviewed, resolveRefs, STATUS_LABEL } from '@/lib/content';
import { getDiseaseBySlug } from '@/lib/diseases';
import { getVideo, isVideoVisible } from '@/lib/content/videos';

const STATIC_REFS: Record<string, string> = { 'clinic-locations': 'Clinic locations and directions', contact: 'Contact the clinic', consultation: 'Request a visit' };

/** Links to condition pages, videos and static pages (refs that are not guide/hi/policy pages). */
function resolveOtherRefs(refs: string[]): Array<{ href: string; label: string }> {
  const out: Array<{ href: string; label: string }> = [];
  for (const r of refs) {
    if (STATIC_REFS[r]) { out.push({ href: `/${r}`, label: STATIC_REFS[r] }); continue; }
    if (r.startsWith('videos/')) {
      const v = getVideo(r.slice(7));
      if (v && isVideoVisible(v)) out.push({ href: `/${r}`, label: `Video: ${v.title}` });
      continue;
    }
    if (!r.includes('/')) {
      const d = getDiseaseBySlug(r);
      if (d) out.push({ href: `/${r}`, label: `${d.name}: health guide` });
    }
  }
  return out;
}
import { BreadcrumbSchema, ArticleSchema } from '@/components/StructuredData';
import CTASection from '@/components/CTASection';
import { SITE_URL } from '@/lib/clinic';
import { withSeo } from '@/lib/seo/metadata';

const PILLAR_LABEL: Record<ContentPage['pillar'], { name: string; href: string }> = {
  'clinic-doctor': { name: 'Patient Guides', href: '/guides' },
  consultation: { name: 'Visit Guides', href: '/guides' },
  'education-evidence': { name: 'Homeopathy Education', href: '/guides' },
  conditions: { name: 'Health Topics', href: '/diseases' },
  symptoms: { name: 'Symptoms & Safety', href: '/guides' },
  local: { name: 'Clinic Locations', href: '/clinic-locations' },
  'hindi-hinglish': { name: 'हिंदी / Hinglish', href: '/guides' },
  trust: { name: 'Policies', href: '/policies/editorial-policy' },
};

const HREFLANG: Record<ContentPage['language'], string> = { en: 'en-IN', hi: 'hi-IN', 'hi-Latn': 'hi-Latn-IN' };

export function contentMetadata(p: ContentPage): Metadata {
  const url = contentUrl(p);
  const languages: Record<string, string> = {};
  // hreflang only between genuinely equivalent EN <-> HI (Devanagari) pages that are both live
  if (p.translations && (p.language === 'en' || p.language === 'hi')) {
    const alt = resolveRefs(Object.values(p.translations).filter(Boolean) as string[]).filter(
      (a) => isLive(a) && (a.language === 'en' || a.language === 'hi')
    );
    if (alt.length && isLive(p)) {
      languages[HREFLANG[p.language]] = url;
      alt.forEach((a) => (languages[HREFLANG[a.language]] = contentUrl(a)));
    }
  }
  return withSeo(contentPath(p), {
    title: p.title,
    description: p.metaDescription,
    alternates: { canonical: url, ...(Object.keys(languages).length ? { languages } : {}) },
    robots: isIndexable(p) ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: { title: p.title, description: p.metaDescription, url, type: 'article', locale: p.language === 'hi' ? 'hi_IN' : 'en_IN', images: [ogImage(p.h1 || p.title)] },
    twitter: { card: 'summary_large_image', title: p.title, description: p.metaDescription, images: [ogImage(p.h1 || p.title).url] },
  });
}

function BlockView({ b }: { b: Block }) {
  switch (b.type) {
    case 'p':
      return <p className="text-gray-700 leading-relaxed">{b.text}</p>;
    case 'ul':
      return (
        <ul className="list-disc pl-6 space-y-1.5 text-gray-700">
          {b.items.map((i) => <li key={i}>{i}</li>)}
        </ul>
      );
    case 'ol':
      return (
        <ol className="list-decimal pl-6 space-y-1.5 text-gray-700">
          {b.items.map((i) => <li key={i}>{i}</li>)}
        </ol>
      );
    case 'callout': {
      const tone = {
        info: 'bg-blue-50 border-blue-200 text-blue-900',
        warning: 'bg-amber-50 border-amber-200 text-amber-900',
        danger: 'bg-red-50 border-red-300 text-red-900',
      }[b.tone];
      const Icon = b.tone === 'danger' ? ShieldAlert : b.tone === 'warning' ? AlertTriangle : Info;
      return (
        <div className={`border rounded-xl p-4 flex gap-3 ${tone}`} role={b.tone === 'danger' ? 'alert' : undefined}>
          <Icon className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            {b.title && <div className="font-bold mb-1">{b.title}</div>}
            <p className="text-sm leading-relaxed">{b.text}</p>
          </div>
        </div>
      );
    }
    case 'table':
      return (
        <div className="overflow-x-auto border border-gray-200 rounded-xl">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>{b.headers.map((h) => <th key={h} scope="col" className="text-left font-semibold text-gray-900 px-4 py-2.5">{h}</th>)}</tr>
            </thead>
            <tbody>
              {b.rows.map((r, i) => (
                <tr key={i} className="border-t border-gray-100">
                  {r.map((c, j) => <td key={j} className="px-4 py-2.5 text-gray-700 align-top">{c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export default function ContentPageView({ page }: { page: ContentPage }) {
  const pillar = PILLAR_LABEL[page.pillar];
  const related = resolveRefs(page.related);
  const otherRelated = resolveOtherRefs(page.related);
  const translations = resolveRefs(Object.values(page.translations ?? {}).filter(Boolean) as string[]);
  const lang = HREFLANG[page.language].replace('-IN', '');
  const crumbs = [
    { name: 'Home', url: SITE_URL },
    { name: pillar.name, url: `${SITE_URL}${pillar.href}` },
    { name: page.h1, url: contentUrl(page) },
  ];

  return (
    <>
      <BreadcrumbSchema items={crumbs} />
      {isLive(page) && page.type !== 'policy' && <ArticleSchema page={page} />}

      <div className="bg-gray-50 border-b border-gray-200">
        <nav aria-label="Breadcrumb" className="max-w-4xl mx-auto px-4 py-3 flex items-center gap-1 text-sm text-gray-500 flex-wrap">
          <Link href="/" className="hover:text-green-700">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <Link href={pillar.href} className="hover:text-green-700">{pillar.name}</Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="text-gray-900 font-medium" aria-current="page">{page.h1}</span>
        </nav>
      </div>

      {!isLive(page) && (
        <div className="bg-amber-100 border-b border-amber-300 text-amber-900 text-sm">
          <div className="max-w-4xl mx-auto px-4 py-2.5">
            <strong>Draft preview — not public.</strong> Status: {STATUS_LABEL[page.status]}. This page is hidden in production, set to noindex, and kept out of the sitemap until a medical reviewer approves it.
          </div>
        </div>
      )}

      {isLive(page) && isUnreviewed(page) && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 text-sm">
          <div className="max-w-4xl mx-auto px-4 py-2.5">
            <strong>Not yet checked by a doctor.</strong> This guide is general information only. It is waiting for medical review. Do not stop or change any medicine because of it. If you feel very unwell, go to a hospital or call 112.
          </div>
        </div>
      )}

      <article lang={lang} className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight mb-4">{page.h1}</h1>

        <div className="text-xs text-gray-500 mb-6 flex flex-wrap gap-x-4 gap-y-1">
          <span>Written by: {page.author}</span>
          <span>Medically reviewed by: {page.medicalReviewer || (page.type === 'policy' ? 'Not applicable' : 'Pending')}</span>
          {page.reviewedOn && <span>Reviewed: {page.reviewedOn}</span>}
          <span>Updated: {page.updatedOn}</span>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-xl p-5 mb-8">
          <div className="text-xs font-semibold uppercase tracking-wide text-green-800 mb-1">Short answer</div>
          <p className="text-gray-800 leading-relaxed">{page.summary}</p>
        </div>

        {translations.length > 0 && (
          <p className="text-sm text-gray-600 mb-8">
            Also available in:{' '}
            {translations.map((t, i) => (
              <span key={t.slug}>
                {i > 0 && ', '}
                <Link href={contentPath(t)} hrefLang={HREFLANG[t.language]} className="text-green-700 underline">
                  {t.language === 'hi' ? 'हिंदी' : t.language === 'hi-Latn' ? 'Hinglish' : 'English'}
                </Link>
              </span>
            ))}
          </p>
        )}

        <div className="space-y-10">
          {page.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{s.heading}</h2>
              <div className="space-y-4">{s.blocks.map((b, i) => <BlockView key={i} b={b} />)}</div>
            </section>
          ))}

          {page.faqs && page.faqs.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Frequently asked questions</h2>
              <div className="space-y-4">
                {page.faqs.map((f) => (
                  <div key={f.question} className="border border-gray-200 rounded-xl p-4">
                    <h3 className="font-semibold text-gray-900 mb-1">{f.question}</h3>
                    <p className="text-gray-700 text-sm leading-relaxed">{f.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {page.sources.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2"><BookOpen className="h-5 w-5" aria-hidden="true" /> Sources</h2>
              <ol className="list-decimal pl-6 space-y-1 text-sm text-gray-600">
                {page.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-green-700 underline">{s.title}</a> — {s.publisher}. Accessed {s.accessed}.
                  </li>
                ))}
              </ol>
            </section>
          )}

          {(related.length > 0 || otherRelated.length > 0) && (
            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-3">Related guides</h2>
              <ul className="grid sm:grid-cols-2 gap-3">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={contentPath(r)} className="block border border-gray-200 rounded-xl p-4 hover:border-green-400 transition-colors">
                      <span className="font-semibold text-gray-900">{r.h1}</span>
                    </Link>
                  </li>
                ))}
                {otherRelated.map((r) => (
                  <li key={r.href}>
                    <Link href={r.href} className="block border border-gray-200 rounded-xl p-4 hover:border-green-400 transition-colors">
                      <span className="font-semibold text-gray-900">{r.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <p className="text-xs text-gray-500 border-t border-gray-200 pt-4">
            This page is for learning only. It does not replace a doctor. Do not stop your medicine without asking your doctor. In an emergency, call 112.{' '}
            <Link href="/policies/medical-disclaimer" className="underline">Medical disclaimer</Link> ·{' '}
            <Link href="/policies/editorial-policy" className="underline">Editorial policy</Link>
          </p>
        </div>
      </article>

      {page.cta === 'appointment' && <CTASection variant="banner" title="Ask About an Appointment" subtitle="Contact the clinic to ask about availability. Bring your reports and medicine list." />}
      {page.cta === 'consultation-guide' && (
        <div className="max-w-4xl mx-auto px-4 pb-12">
          <Link href="/guides/first-homeopathy-consultation" className="inline-flex items-center gap-2 bg-green-600 text-white px-5 py-3 rounded-xl font-semibold hover:bg-green-700">
            What happens at a first consultation →
          </Link>
        </div>
      )}
    </>
  );
}
