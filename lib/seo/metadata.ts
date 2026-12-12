import type { Metadata } from 'next';
import { ogImage } from '@/lib/og';
import pageSeo from './page-metadata.json';

/**
 * One place for every page's search title and meta description.
 *
 * Why: the old root layout added " | German Homoeopathic Clinic, Prayagraj" to every
 * title, so most titles ran past 60 characters and repeated the city and brand.
 * Now the layout adds nothing, and each URL's title and description are written by
 * hand in page-metadata.json (see seo/metadata/METADATA_AUDIT_FINAL.md).
 *
 * The JSON wins over the older metaTitle / metaDescription fields in the content
 * files. A page with no JSON entry keeps its own title and description, with no suffix.
 * Robots, canonical and hreflang are never changed here.
 */
type SeoEntry = { title: string; description: string; lang?: 'en' | 'hi' | 'hi-Latn' };
const SEO = pageSeo as Record<string, SeoEntry>;

export function getPageSeo(path: string): SeoEntry | undefined {
  return SEO[path];
}

/** Cut text at a word boundary so a fallback description never ends mid-word. */
export function trimToWord(text: string, max = 155): string {
  const t = text.replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  const at = cut.lastIndexOf(' ');
  return `${(at > 60 ? cut.slice(0, at) : cut).replace(/[,;:\s]+$/, '')}…`;
}

function plainTitle(title: Metadata['title']): string | undefined {
  if (!title) return undefined;
  if (typeof title === 'string') return title;
  if ('absolute' in title && title.absolute) return title.absolute;
  if ('default' in title && title.default) return title.default;
  return undefined;
}

/**
 * Apply the reviewed title and description for `path` to a page's metadata,
 * including Open Graph and Twitter, so social cards match the search snippet.
 */
export function withSeo(path: string, base: Metadata = {}): Metadata {
  const entry = SEO[path];
  const title = entry?.title ?? plainTitle(base.title);
  const description = entry?.description ?? base.description ?? undefined;
  if (!title) return base;
  const og = (base.openGraph ?? {}) as NonNullable<Metadata['openGraph']> & { locale?: string };
  const locale = entry?.lang ? (entry.lang === 'hi' ? 'hi_IN' : 'en_IN') : og.locale ?? 'en_IN';
  const tw = (base.twitter ?? {}) as NonNullable<Metadata['twitter']>;
  const image = ogImage(title);
  return {
    ...base,
    title: { absolute: title },
    description,
    openGraph: { siteName: 'German Homoeopathic Clinic', type: 'website', images: [image], ...og, title, description: description ?? undefined, locale },
    twitter: { card: 'summary_large_image', images: [image.url], ...tw, title, description: description ?? undefined },
  };
}
