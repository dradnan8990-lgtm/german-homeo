import type { ContentPage } from '@/lib/content/types';
import { LIVE_STATUSES } from '@/lib/content/types';
import { englishGuides } from '@/lib/content/pages-en';
import { hindiPages } from '@/lib/content/pages-hi';
import { policyPages } from '@/lib/content/pages-policies';
import { newPages } from '@/lib/content/pages-new';
import { newPages2 } from '@/lib/content/pages-new2';
import { medicinePages } from '@/lib/content/pages-medicines';
import { EXTRA_SECTIONS, EXTRA_FAQS } from '@/lib/content/pages-extra';
import { SITE_URL } from '@/lib/clinic';

/** Merge extra depth (pages-extra.ts) into the original drafts by id. */
function withExtras(p: ContentPage): ContentPage {
  const sec = EXTRA_SECTIONS[p.id];
  const faq = EXTRA_FAQS[p.id];
  if (!sec && !faq) return p;
  return { ...p, sections: [...p.sections, ...(sec ?? [])], faqs: [...(p.faqs ?? []), ...(faq ?? [])] };
}

export const allContent: ContentPage[] = [...englishGuides, ...hindiPages, ...newPages, ...newPages2, ...medicinePages, ...policyPages].map(withExtras);

/**
 * Draft preview: non-published pages render only in `next dev`, or when
 * CONTENT_PREVIEW=1 is set for a private preview deployment. Production never
 * shows them, and they are always noindex and absent from the sitemap.
 */
export const PREVIEW = process.env.NODE_ENV !== 'production' || process.env.CONTENT_PREVIEW === '1';

/**
 * Owner decision 2026-12-12: publish all /guides and /hi pages now and let Google index them,
 * before the doctor's review.
 * Their status stays as it is (e.g. 'awaiting-medical-review'), so the page still shows
 * "Medically reviewed by: Pending" and an unreviewed notice until a real review is recorded.
 */
const PUBLISHED_BEFORE_REVIEW: ContentPage['route'][] = ['guides', 'hi'];

/** Live pages to keep out of Google (route/slug). */
export const LIVE_NOINDEX = new Set<string>([
  // Empty by owner decision 2026-12-12 ("keep all live"). Candidates the SEO audit suggested
  // holding back are listed in seo/metadata/CANNIBALIZATION_REPORT.md.
]);

export function isLive(p: ContentPage): boolean {
  return LIVE_STATUSES.includes(p.status) || (PUBLISHED_BEFORE_REVIEW.includes(p.route) && p.status !== 'archived');
}

/** Published, but no doctor review recorded yet (policies do not need one). */
export function isUnreviewed(p: ContentPage): boolean {
  return p.type !== 'policy' && !p.medicalReviewer;
}

export function isVisible(p: ContentPage): boolean {
  return isLive(p) || PREVIEW;
}

export function isIndexable(p: ContentPage): boolean {
  return isLive(p) && p.indexable && !LIVE_NOINDEX.has(`${p.route}/${p.slug}`);
}

export function getContent(route: ContentPage['route'], slug: string): ContentPage | undefined {
  const p = allContent.find((c) => c.route === route && c.slug === slug);
  return p && isVisible(p) ? p : undefined;
}

export function visibleContent(route?: ContentPage['route']): ContentPage[] {
  return allContent.filter((c) => isVisible(c) && (!route || c.route === route));
}

export function contentPath(p: Pick<ContentPage, 'route' | 'slug'>): string {
  return `/${p.route}/${p.slug}`;
}

export function contentUrl(p: Pick<ContentPage, 'route' | 'slug'>): string {
  return `${SITE_URL}${contentPath(p)}`;
}

/** Resolve 'guides/slug' style references to visible pages only (no links to hidden drafts in prod). */
export function resolveRefs(refs: string[]): ContentPage[] {
  return refs
    .map((r) => {
      const [route, slug] = r.split('/') as [ContentPage['route'], string];
      return getContent(route, slug);
    })
    .filter((p): p is ContentPage => Boolean(p));
}

export const STATUS_LABEL: Record<ContentPage['status'], string> = {
  draft: 'Draft',
  'in-research': 'In research',
  'awaiting-sources': 'Awaiting sources',
  'awaiting-medical-review': 'Awaiting medical review',
  'awaiting-seo-review': 'Awaiting SEO review',
  approved: 'Approved',
  published: 'Published',
  'needs-update': 'Needs update',
  archived: 'Archived',
};
