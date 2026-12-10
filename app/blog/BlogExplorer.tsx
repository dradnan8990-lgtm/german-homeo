'use client';

import { hiLang } from '@/lib/utils';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Search, ArrowRight, X } from 'lucide-react';

export interface BlogCard {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  query?: string;
  draft?: boolean;
  lang?: 'en' | 'hi';
}

export default function BlogExplorer({ posts, categories }: { posts: BlogCard[]; categories: string[] }) {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState<string>('All');

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return posts.filter((p) =>
      (cat === 'All' || p.category === cat) &&
      (!needle || `${p.title} ${p.excerpt} ${p.query ?? ''}`.toLowerCase().includes(needle)),
    );
  }, [posts, q, cat]);

  return (
    <>
      <div className="sticky top-16 z-20 -mx-4 px-4 py-4 bg-white/90 backdrop-blur border-b border-gray-100">
        <div className="relative max-w-2xl mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search a question, e.g. coffee, pregnancy, potency, expiry..."
            className="w-full rounded-2xl border border-gray-200 bg-white py-3.5 pl-12 pr-10 text-gray-900 shadow-sm outline-none focus:border-green-500 focus:ring-4 focus:ring-green-100"
            aria-label="Search articles"
          />
          {q && (
            <button type="button" onClick={() => setQ('')} className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-700" aria-label="Clear search">
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:justify-center sm:overflow-visible [scrollbar-width:none]">
          {['All', ...categories].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${cat === c ? 'bg-green-700 text-white' : 'bg-gray-100 text-gray-700 hover:bg-green-50 hover:text-green-800'}`}
            >
              <span lang={hiLang(c)}>{c}</span>
            </button>
          ))}
        </div>
      </div>

      <p className="mt-6 mb-4 text-sm text-gray-500">{filtered.length} article{filtered.length === 1 ? '' : 's'}</p>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 p-10 text-center text-gray-600">
          No article matches that yet. Ask the clinic on WhatsApp and we will answer.
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              lang={post.lang === 'hi' ? 'hi' : undefined}
              className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-green-400 hover:shadow-lg"
            >
              <div className="mb-3 flex items-center gap-2">
                <span className="rounded-full bg-green-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-green-800" lang={hiLang(post.category)}>{post.category}</span>
                {post.draft && <span className="rounded-full bg-amber-100 px-2 py-1 text-[10px] font-bold uppercase text-amber-800">Draft</span>}
              </div>
              <h2 className="mb-2 font-bold leading-snug text-gray-900 group-hover:text-green-700">{post.title}</h2>
              <p className="line-clamp-3 text-sm leading-relaxed text-gray-600">{post.excerpt}</p>
              <span className="mt-auto pt-4 flex items-center gap-1 text-sm font-semibold text-green-700">
                Read the answer <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
