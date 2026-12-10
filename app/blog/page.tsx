import type { Metadata } from 'next';
import { blogPosts } from '@/lib/blog-data';
import { siteConfig } from '@/lib/site-config';
import CTASection from '@/components/CTASection';
import Breadcrumbs from '@/components/Breadcrumbs';
import BlogExplorer, { type BlogCard } from './BlogExplorer';

export const metadata: Metadata = {
  title: 'Homeopathy Questions Answered: Health Blog | German Homoeopathic Clinic, Prayagraj',
  description:
    'Clear, honest answers to the questions people search about homeopathy: how it works, how to take medicines, safety, pregnancy, children and common conditions. In English and Hindi.',
  alternates: { canonical: `${siteConfig.url}/blog` },
};

const CATEGORY_ORDER = [
  'Homeopathy Basics',
  'How to Take Homeopathic Medicine',
  'Food & Safety Tips',
  'Safety',
  'Taking Other Medicines',
  'Potency & Mother Tincture',
  'Pregnancy & Breastfeeding',
  'Children',
  'Health Conditions',
  'Proof & Rules',
  'Comparisons',
  'Courses & Careers',
  'हिंदी लेख',
];

const LEGACY_CATEGORY: Record<string, string> = {
  education: 'Homeopathy Basics',
  hair: 'Health Conditions',
  digestive: 'Health Conditions',
  'womens-health': 'Health Conditions',
};

export default function BlogPage() {
  const cards: BlogCard[] = blogPosts.map((p) => ({ slug: p.slug, title: p.title, excerpt: p.excerpt, category: LEGACY_CATEGORY[p.category] ?? p.category, query: p.query, draft: p.draft, lang: p.lang }));
  const present = new Set(cards.map((c) => c.category));
  const categories = [...CATEGORY_ORDER.filter((c) => present.has(c)), ...Array.from(present).filter((c) => !CATEGORY_ORDER.includes(c))];

  return (
    <>
      <Breadcrumbs items={[{ name: 'Blog', path: '/blog' }]} />
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-green-900 text-white py-16 px-4">
        <div className="absolute inset-0 opacity-[0.06] [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:22px_22px]" aria-hidden />
        <div className="relative max-w-3xl mx-auto text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-green-300 mb-3">Health Blog · English &amp; <span lang="hi">हिंदी</span></p>
          <h1 className="text-3xl sm:text-5xl font-bold leading-tight mb-4">Your Homeopathy Questions, Answered Honestly</h1>
          <p className="text-gray-300 text-lg">
            Real questions people ask on Google, answered in simple words: what homeopathy can and cannot do, how to take medicines safely, and when you need another doctor.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 pb-16">
        <BlogExplorer posts={cards} categories={categories} />
      </section>

      <CTASection variant="banner" title="Still Have a Question?" subtitle="Send it to the clinic on WhatsApp or request a callback. Dr Adnan Ahmad will give you an honest answer, like when you need a test or another doctor." />
    </>
  );
}
