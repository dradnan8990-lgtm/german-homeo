import { notFound } from 'next/navigation';
import { ogImage } from '@/lib/og';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ReviewBox, UrgentCareBox, SafetyLine } from '@/components/content/ArticleParts';
import { liveHref } from '@/lib/content';
import { Clock, ArrowRight } from 'lucide-react';
import { getBlogPostBySlug, getAllBlogSlugs, blogPosts } from '@/lib/blog-data';
import { getDiseaseBySlug } from '@/lib/diseases';
import { siteConfig } from '@/lib/site-config';
import { telHref, waHref } from '@/lib/clinic';
import CTASection from '@/components/CTASection';
import FAQSection from '@/components/FAQSection';
import { FAQSchema, BlogArticleSchema } from '@/components/StructuredData';
import Breadcrumbs from '@/components/Breadcrumbs';
import BlogClips, { type BlogClip } from '@/components/BlogClips';
import { videos, isVideoVisible } from '@/lib/content/videos';

/** No blog post has a recorded medical review yet. Posts with serious-condition or cure framing are noindexed until rewritten and approved. */
const NOINDEX_UNTIL_REVIEWED = new Set(['piles-ka-permanent-solution', 'pcos-natural-treatment-guide']);

export async function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = getBlogPostBySlug(params.slug);
  if (!post) return { title: 'Not Found' };

  return {
    title: post.query ? { absolute: post.metaTitle } : post.metaTitle,
    description: post.metaDescription,
    robots: post.draft || NOINDEX_UNTIL_REVIEWED.has(post.slug) ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      url: `${siteConfig.url}/blog/${post.slug}`,
      type: 'article',
      images: [ogImage(post.title, post.category || 'Blog')],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.metaTitle,
      description: post.metaDescription,
      images: [ogImage(post.title, post.category || 'Blog').url],
    },
    alternates: {
      canonical: `${siteConfig.url}/blog/${post.slug}`,
    },
  };
}

/** Wraps runs of <li> in a <ul> so lists are real lists for screen readers. */
function groupLists(nodes: JSX.Element[]): JSX.Element[] {
  const out: JSX.Element[] = [];
  let run: JSX.Element[] = [];
  const flush = () => {
    if (run.length) out.push(<ul key={`ul-${out.length}`} className="list-disc pl-6 mb-3">{run}</ul>);
    run = [];
  };
  for (const n of nodes) {
    if (n.type === 'li') run.push(n);
    else { flush(); out.push(n); }
  }
  flush();
  return out;
}

function renderMarkdown(content: string) {
  return groupLists(content
    .split('\n')
    .map((line, i) => {
      // Body headings start at h2: the page already has one h1 (post title)
      if (line.startsWith('# ')) return <h2 key={i} className="text-2xl sm:text-3xl font-bold text-gray-900 mt-8 mb-4">{line.replace('# ', '')}</h2>;
      if (line.startsWith('## ')) return <h2 key={i} className="text-xl sm:text-2xl font-bold text-gray-900 mt-6 mb-3">{line.replace('## ', '')}</h2>;
      if (line.startsWith('### ')) return <h3 key={i} className="text-lg font-bold text-gray-900 mt-5 mb-2">{line.replace('### ', '')}</h3>;
      if (line.startsWith('- **')) {
        const match = line.match(/- \*\*(.*?)\*\*: (.*)/);
        if (match) return <li key={i} className="mb-1"><strong>{match[1]}</strong>: {match[2]}</li>;
      }
      if (line.startsWith('- ')) return <li key={i} className="mb-1 text-gray-700">{line.replace('- ', '')}</li>;
      if (line.startsWith('**')) {
        const text = line.replace(/\*\*/g, '');
        return <p key={i} className="font-semibold text-gray-900 mt-2">{text}</p>;
      }
      if (line.trim() === '') return <div key={i} className="h-2" />;
      return <p key={i} className="text-gray-700 leading-relaxed mb-2">{line}</p>;
    }));
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getBlogPostBySlug(params.slug);
  if (!post) notFound();

  // Topic cluster: posts sharing a disease page rank first, then same category.
  const score = (p: typeof post) =>
    p.relatedDiseases.filter((d) => post.relatedDiseases.includes(d)).length * 3 + (p.category === post.category ? 1 : 0);
  const relatedPosts = blogPosts
    .filter((p) => p.slug !== post.slug && score(p) >= 1)
    .sort((a, b) => score(b) - score(a))
    .slice(0, 5);
  const clips: BlogClip[] = (post.clips ?? []).map((c) => {
    const v = videos.find((x) => x.platformId === c.id && isVideoVisible(x));
    return { ...c, videoPage: v ? `/videos/${v.slug}` : undefined };
  });
  const relatedDiseasePages = post.relatedDiseases.map((s) => getDiseaseBySlug(s)).filter(Boolean);

  return (
    <>
      <Breadcrumbs items={[{ name: 'Blog', path: '/blog' }, { name: post.title, path: `/blog/${post.slug}` }]} />

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Main content */}
          <article className={`lg:col-span-2 ${post.lang === 'hi' ? 'font-hindi-page' : ''}`} lang={post.lang === 'hi' ? 'hi' : undefined}>
            {post.draft && (
              <div className="mb-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
                <strong>Draft, preview only.</strong> Awaiting review by a registered doctor before publishing. Not shown on the live site and set to noindex.
                {post.query && <span className="block mt-1">Answers the real Google search: &ldquo;{post.query}&rdquo;</span>}
                {post.legal && <span className="block mt-1 text-red-800">Legal check needed: {post.legal}</span>}
              </div>
            )}
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-semibold text-green-700 uppercase tracking-wide bg-green-50 px-2 py-1 rounded">
                {post.category}
              </span>
              <span className="text-xs text-gray-500 flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {new Date(post.publishedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 leading-tight">{post.title}</h1>
            <p className="text-gray-600 text-base mb-6 leading-relaxed">{post.excerpt}</p>
            <ReviewBox lang={post.lang === 'hi' ? 'hi' : 'en'} className="mb-8" record={{ author: `${siteConfig.clinicName} editorial team` }} />
            <BlogArticleSchema
              headline={post.title}
              description={post.metaDescription}
              url={`${siteConfig.url}/blog/${post.slug}`}
              datePublished={post.publishedAt}
              lang={post.lang}
            />
            {clips.length > 0 && <BlogClips clips={clips} lang={post.lang} />}
            <div className="prose max-w-none">
              {renderMarkdown(post.content)}
            </div>

            <UrgentCareBox lang={post.lang === 'hi' ? 'hi' : 'en'} className="mt-10" moreHref={liveHref('guides', 'when-to-seek-urgent-medical-care')} />
            <SafetyLine lang={post.lang === 'hi' ? 'hi' : 'en'} className="mt-4" />

            {post.faqs && post.faqs.length > 0 && (
              <>
                <FAQSection faqs={post.faqs} title={post.lang === 'hi' ? 'अक्सर पूछे जाने वाले सवाल' : 'Often Asked Questions'} />
                {!post.draft && <FAQSchema faqs={post.faqs} />}
              </>
            )}

            {/* Related disease links internal linking */}
            {relatedDiseasePages.length > 0 && (
              <div className="mt-8 bg-green-50 border border-green-200 rounded-xl p-5">
                <h3 className="font-bold text-gray-900 mb-3">Related Health Topics</h3>
                <div className="space-y-2">
                  {relatedDiseasePages.map((d) => d && (
                    <Link key={d.slug} href={`/${d.slug}`} className="flex items-center gap-2 text-green-700 hover:text-green-800 font-medium text-sm transition-colors">
                      <ArrowRight className="h-3.5 w-3.5" />
                      {d.name}: symptoms, care and when to see a doctor
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {relatedPosts.length > 0 && (
              <nav aria-labelledby="keep-reading" className="mt-8 rounded-xl border border-gray-200 p-5">
                <h2 id="keep-reading" className="font-bold text-gray-900 mb-3">{post.lang === 'hi' ? 'इस विषय पर और पढ़ें' : 'Keep reading on this topic'}</h2>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {relatedPosts.slice(0, 4).map((rp) => (
                    <li key={rp.slug}>
                      <Link href={`/blog/${rp.slug}`} className="group flex items-start gap-2 text-sm font-medium text-gray-800 hover:text-green-700">
                        <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-green-600 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                        {rp.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}

            <div className="mt-6 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full">{tag}</span>
              ))}
            </div>
          </article>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="sticky top-24 space-y-5">
              <div className="bg-green-700 text-white rounded-xl p-5">
                <h3 className="font-bold text-lg mb-2">Have a question about this?</h3>
                <p className="text-green-100 text-sm mb-4">Talk to Dr Adnan Ahmad at German Homoeopathic Clinic, Prayagraj. Bring your reports for an honest opinion.</p>
                <Link href="/consultation" className="block text-center bg-white text-green-700 px-4 py-2.5 rounded-lg font-bold hover:bg-green-50 transition-colors text-sm mb-2">
                  Request a consultation
                </Link>
                <Link href="/consultation-checklist" className="block text-center text-green-100 hover:text-white text-xs font-medium mb-3 underline underline-offset-2">
                  Free printable first-visit checklist
                </Link>
                <Link href="/consultation" className="block text-center border border-white/50 text-white px-4 py-2.5 rounded-lg font-bold hover:bg-white/10 transition-colors text-sm">Book an appointment</Link>
              </div>

              {relatedPosts.length > 0 && (
                <div className="bg-white border border-gray-200 rounded-xl p-5">
                  <h3 className="font-bold text-gray-900 mb-3">Related Articles</h3>
                  <div className="space-y-3">
                    {relatedPosts.map((rp) => (
                      <Link key={rp.slug} href={`/blog/${rp.slug}`} className="block hover:text-green-700 transition-colors">
                        <div className="font-medium text-sm text-gray-900 hover:text-green-700 leading-snug">{rp.title}</div>
                        <div className="text-xs text-gray-500 mt-0.5">{rp.category}</div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <CTASection variant="banner" />
    </>
  );
}
