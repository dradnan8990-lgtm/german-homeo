# Post-Launch 90-Day Roadmap

"Launch" = deploying branch `seo-content-system` to production after approval.

## Days 0–7
- Deploy (after explicit approval). Smoke test: home, about, contact, consultation, a disease page, a guide, sitemap, robots.
- Apply the Supabase migration (after approval); submit a test lead and confirm fields saved.
- Search Console: verify domain, submit sitemap, request indexing of key pages.
- Install GTM/GA4; map dataLayer events; mark key events.
- Check GBP matches site (name, phone, address, hours).

## Days 8–30
- Publish the first reviewed guides (see CONTENT_CALENDAR_90_DAYS).
- Rewrite the top 4 legacy disease pages.
- Weekly: index coverage, crawl errors, form leads.
- Run PageSpeed on home + one disease page; fix any LCP/CLS problems without redesign.

## Days 31–60
- First real keyword data from Search Console: replace "hypothesis" rows in KEYWORD_MASTER.csv with measured impressions/clicks.
- Re-prioritise inventory using measured demand.
- Test AI-search visibility with the 24 questions in AI_SEARCH_QUERY_DATABASE.csv (manual, record results).
- Collect real reviews on GBP (ask patients politely; no incentives).

## Days 61–90
- Serious-condition pages (education + referral) after review.
- Monthly report: impressions, clicks, CTR, leads by page/source, lead → appointment rate.
- Decide next 90 days: which clusters earned impressions, which pages to improve, whether to expand toward the 1,000-page map.

## Success measures (no promised rankings)
- All published pages reviewed and indexed.
- Leads tracked with source for 100% of form submissions.
- Measured growth in impressions for local doctor queries vs the first Search Console baseline.
