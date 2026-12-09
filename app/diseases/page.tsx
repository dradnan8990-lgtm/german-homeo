import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { diseases } from '@/lib/diseases';
import { siteConfig } from '@/lib/site-config';
import CTASection from '@/components/CTASection';

export const metadata: Metadata = {
  title: 'All Diseases Treated | Homeopathy Treatment Allahabad | Dr Adnan Ahmad',
  description:
    'Dr Adnan Ahmad Allahabad mein 50+ diseases ka homeopathic treatment karte hain – hair fall, piles, skin disease, kidney stone, PCOS, thyroid aur bahut kuch. Har condition ke liye dedicated page.',
  alternates: { canonical: `${siteConfig.url}/diseases` },
};

const categories = [
  { key: 'hair', label: 'Hair & Scalp' },
  { key: 'skin', label: 'Skin Diseases' },
  { key: 'digestive', label: 'Digestive' },
  { key: 'hormonal', label: 'Hormonal' },
  { key: 'urinary', label: 'Urinary' },
  { key: 'respiratory', label: 'Respiratory' },
  { key: 'musculoskeletal', label: 'Joints & Bones' },
  { key: 'neurological', label: 'Neurological' },
  { key: 'metabolic', label: 'Metabolic' },
  { key: 'mental', label: 'Mental Health' },
  { key: 'sexual', label: 'Sexual Health' },
  { key: 'paediatric', label: 'Paediatric' },
  { key: 'general', label: 'General' },
];

export default function DiseasesPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-gray-900 to-green-900 text-white py-14 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">All Conditions – Homeopathic Treatment</h1>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Dr Adnan Ahmad 50+ conditions ko treat karte hain. Har disease ke liye detailed page – symptoms, causes, homeopathic approach, aur FAQs.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-12">
        {categories.map((cat) => {
          const catDiseases = diseases.filter((d) => d.category === cat.key);
          if (!catDiseases.length) return null;

          return (
            <div key={cat.key} className="mb-10">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="h-1 w-6 bg-green-600 rounded inline-block" />
                {cat.label}
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                {catDiseases.map((d) => (
                  <Link
                    key={d.slug}
                    href={`/${d.slug}`}
                    className="flex items-start gap-3 bg-white border border-gray-200 rounded-xl p-4 hover:border-green-400 hover:shadow-md transition-all group"
                  >
                    <div>
                      <div className="font-semibold text-gray-900 text-sm group-hover:text-green-700 transition-colors">{d.name}</div>
                      {d.nameHindi && <div className="text-xs text-gray-500">{d.nameHindi}</div>}
                      <div className="text-xs text-green-600 font-medium mt-1 flex items-center gap-1">
                        Read More <ArrowRight className="h-3 w-3" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </section>

      <CTASection variant="banner" />
    </>
  );
}
