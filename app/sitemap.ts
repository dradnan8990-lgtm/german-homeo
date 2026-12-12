import type { MetadataRoute } from 'next';
import { getAllSlugs } from '@/lib/diseases';
import { blogPosts } from '@/lib/blog-data';
import { SITE_URL, verifiedBranches } from '@/lib/clinic';
import { allContent, contentUrl, isIndexable } from '@/lib/content';
import { getDiseaseReview } from '@/lib/content/disease-review';
import { videos, isVideoLive } from '@/lib/content/videos';

export const dynamic = 'force-static';

/**
 * Only canonical, indexable, published URLs (SITEMAP_INDEXING_PLAN.md).
 * Excluded: drafts, noindexed legacy pages,
 * /clinic-locations until a branch is verified, API routes, thank-you states.
 * lastModified uses real content dates where we have them, not "now" on every build.
 */
const BLOG_NOINDEX = new Set(['piles-ka-permanent-solution', 'pcos-natural-treatment-guide']);
const LEGACY_REVIEWED = '2026-12-10';

export default function sitemap(): MetadataRoute.Sitemap {
  const core = ['', '/about', '/contact', '/consultation', '/diseases', '/blog', '/privacy-policy', '/terms', '/consultation-checklist'].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: LEGACY_REVIEWED,
  }));

  const locations = verifiedBranches().length ? [{ url: `${SITE_URL}/clinic-locations`, lastModified: LEGACY_REVIEWED }] : [];

  const diseasePages = getAllSlugs()
    .filter((slug) => getDiseaseReview(slug).indexable)
    .map((slug) => ({ url: `${SITE_URL}/${slug}`, lastModified: LEGACY_REVIEWED }));

  const blogPages = blogPosts
    .filter((p) => !p.draft && !BLOG_NOINDEX.has(p.slug))
    .map((post) => ({ url: `${SITE_URL}/blog/${post.slug}`, lastModified: post.publishedAt }));

  const content = allContent.filter(isIndexable).map((p) => ({ url: contentUrl(p), lastModified: p.updatedOn }));
  const guidesHub = allContent.some((p) => isIndexable(p) && p.route !== 'policies') ? [{ url: `${SITE_URL}/guides`, lastModified: LEGACY_REVIEWED }] : [];

  const liveVideos = videos.filter(isVideoLive);
  const videoPages = liveVideos.length
    ? [{ url: `${SITE_URL}/videos`, lastModified: '2026-12-12' }, ...liveVideos.map((v) => ({ url: `${SITE_URL}/videos/${v.slug}`, lastModified: '2026-12-12' }))]
    : [];

  return [...core, ...locations, ...guidesHub, ...diseasePages, ...blogPages, ...content, ...videoPages];
}
