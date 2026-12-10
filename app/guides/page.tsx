import Link from 'next/link';
import type { Metadata } from 'next';
import { visibleContent, contentPath, isLive, STATUS_LABEL, allContent } from '@/lib/content';
import type { ContentPage } from '@/lib/content/types';
import { SITE_URL } from '@/lib/clinic';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Patient Guides: Homeopathy, Visits and Health Safety',
  description: 'Plain-language guides from German Homoeopathic Clinic, Prayagraj: what homeopathy is, the proof, preparing for a visit and when to seek urgent care.',
  alternates: { canonical: `${SITE_URL}/guides` },
  // Hub stays noindex until at least one guide is published (avoids an empty, thin page in search)
  robots: allContent.some((p) => isLive(p) && p.route !== 'policies') ? { index: true, follow: true } : { index: false, follow: true },
};

const GROUPS: Array<{ title: string; pillars: ContentPage['pillar'][]; lang?: string }> = [
  { title: 'Homeopathy education and proof', pillars: ['education-evidence'] },
  { title: 'Preparing for your visit', pillars: ['consultation'] },
  { title: 'Symptoms and safety', pillars: ['symptoms'] },
  { title: 'Choosing a doctor', pillars: ['clinic-doctor'] },
  { title: 'हिंदी और Hinglish', pillars: ['hindi-hinglish'], lang: 'hi' },
];

export default function GuidesHub() {
  const pages = [...visibleContent('guides'), ...visibleContent('hi')];
  return (
    <>
      <Breadcrumbs items={[{ name: 'Patient Guides', path: '/guides' }]} />
      <section className="bg-gradient-to-br from-gray-900 to-green-900 text-white py-14 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">Patient Guides</h1>
          <p className="text-gray-300">Honest, simple information to help you understand homeopathy, prepare for a consultation and stay safe.</p>
        </div>
      </section>
      <div className="max-w-5xl mx-auto px-4 py-12 space-y-12">
        {GROUPS.map((g) => {
          const items = pages.filter((p) => g.pillars.includes(p.pillar));
          if (!items.length) return null;
          return (
            <section key={g.title}>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{g.lang ? <span lang={g.lang}>{g.title}</span> : g.title}</h2>
              <ul className="grid sm:grid-cols-2 gap-4">
                {items.map((p) => (
                  <li key={p.id}>
                    <Link href={contentPath(p)} className="block h-full border border-gray-200 rounded-xl p-5 hover:border-green-400 hover:shadow-md transition-all">
                      <span className="font-semibold text-gray-900">{p.h1}</span>
                      <p className="text-sm text-gray-600 mt-2 line-clamp-3">{p.metaDescription}</p>
                      {!isLive(p) && <span className="inline-block mt-3 text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded">Draft: {STATUS_LABEL[p.status]}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
        {pages.length === 0 && <p className="text-gray-600">Guides are being medically reviewed and will appear here soon.</p>}
      </div>
    </>
  );
}
