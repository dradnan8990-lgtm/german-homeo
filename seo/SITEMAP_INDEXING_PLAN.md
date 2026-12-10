# Sitemap and Indexing Plan

## How it works now

- `app/sitemap.ts` lists only indexable URLs: core pages, legacy disease pages the review overlay allows (13 of 22), blog posts except the 2 noindexed ones, published content pages, plus the guides hub and `/clinic-locations` once each is eligible.
- Every draft has `robots: noindex` and is excluded from the sitemap. In production, drafts are not rendered at all (404) unless `CONTENT_PREVIEW=1`.
- `app/robots.ts`: allow all, disallow `/api/`, sitemap URL.

## Indexing rules

| Page state | robots | In sitemap |
|---|---|---|
| Published + reviewed | index, follow | Yes |
| Draft / awaiting review | noindex | No (404 in production) |
| Legacy, serious condition, unreviewed | noindex, follow | No |
| Thin utility (videos placeholder, empty hub) | noindex | No |

## Launch steps (need Search Console access)

1. Verify the domain property in Search Console (DNS).
2. Submit `https://besthomeopathydoctorinallahabad.com/sitemap.xml`.
3. Inspect & request indexing for: `/`, `/about`, `/contact`, `/clinic-locations`, first published guides.
4. Check "Pages → Not indexed" weekly for the first 4 weeks.
5. When a legacy page gets noindex, do **not** also block it in robots.txt (Google must crawl it to see noindex).
6. When a page is merged, 301 it and update internal links in the same deploy.

## Expansion to 1,000 pages

Add pages only from `CONTENT_EXPANSION_1000.csv` after demand is confirmed in Search Console. Split sitemaps (sitemap index) once over ~500 URLs is optional; Next.js `generateSitemaps` supports it.
