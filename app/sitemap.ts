import type { MetadataRoute } from 'next';
import { diseases, getAllSlugs } from '@/lib/diseases';
import { blogPosts } from '@/lib/blog-data';
import { siteConfig } from '@/lib/site-config';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ['', '/diseases', '/blog', '/videos', '/about', '/contact', '/consultation', '/privacy-policy', '/terms'].map((path) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: path === '' ? 1 : 0.8,
  }));

  const diseasePages = getAllSlugs().map((slug) => {
    const disease = diseases.find((d) => d.slug === slug);
    return {
      url: `${siteConfig.url}/${slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.9,
      ...(disease?.category ? {} : {}),
    };
  });

  const blogPages = blogPosts.map((post) => ({
    url: `${siteConfig.url}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticPages, ...diseasePages, ...blogPages];
}
