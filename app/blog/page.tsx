import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Clock } from 'lucide-react';
import { blogPosts } from '@/lib/blog-data';
import { siteConfig } from '@/lib/site-config';
import CTASection from '@/components/CTASection';

export const metadata: Metadata = {
  title: 'Health Blog – Homeopathy Tips & Guidance | Dr Adnan Ahmad Allahabad',
  description:
    'Dr Adnan Ahmad ka health blog – homeopathy ke baare mein informative articles, disease guides, aur patient education. Allahabad ka trusted homeopathic doctor.',
  alternates: { canonical: `${siteConfig.url}/blog` },
};

export default function BlogPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-gray-900 to-green-900 text-white py-14 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">Health Blog</h1>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Homeopathy, disease education, aur health tips – Dr Adnan Ahmad ka trusted health blog.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:border-green-400 hover:shadow-md transition-all group"
            >
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-semibold text-green-700 uppercase tracking-wide bg-green-50 px-2 py-1 rounded">
                    {post.category}
                  </span>
                  <span className="text-xs text-gray-400 flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {new Date(post.publishedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </span>
                </div>
                <h2 className="font-bold text-gray-900 mb-2 leading-tight group-hover:text-green-700 transition-colors">
                  {post.title}
                </h2>
                <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">{post.excerpt}</p>
                <div className="text-green-700 text-sm font-semibold mt-4 flex items-center gap-1">
                  Read Full Article <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CTASection variant="banner" />
    </>
  );
}
