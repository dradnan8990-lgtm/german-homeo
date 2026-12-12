import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/clinic';

/**
 * Crawler groups, by purpose:
 *  - SEARCH: search engine indexing (Google, Bing).
 *  - AI_SEARCH: AI search engines that cite pages in answers.
 *  - USER_FETCH: fetches a person triggers from inside an AI assistant.
 *  - AI_TRAINING: AI model training crawlers (owner decision, allowed 2026-12-12).
 * /api/ is closed to all crawlers.
 */
export const dynamic = 'force-static';

const CLOSED = ['/api/'];
const SEARCH = ['Googlebot', 'Bingbot'];
const AI_SEARCH = ['OAI-SearchBot', 'Claude-SearchBot', 'PerplexityBot'];
const USER_FETCH = ['ChatGPT-User', 'Claude-User', 'Perplexity-User'];
// Set to false to opt out of AI model training; does not affect search or AI search.
const ALLOW_AI_TRAINING = true;
const AI_TRAINING = ['GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended', 'CCBot'];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: SEARCH, allow: '/', disallow: CLOSED },
      { userAgent: AI_SEARCH, allow: '/', disallow: CLOSED },
      { userAgent: USER_FETCH, allow: '/', disallow: CLOSED },
      ALLOW_AI_TRAINING
        ? { userAgent: AI_TRAINING, allow: '/', disallow: CLOSED }
        : { userAgent: AI_TRAINING, disallow: '/' },
      { userAgent: '*', allow: '/', disallow: CLOSED },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
