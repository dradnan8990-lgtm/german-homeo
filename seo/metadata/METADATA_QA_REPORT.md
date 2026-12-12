# Metadata QA report

Date: 2026-12-12. Tool: `npm run seo:qa` (scripts/seo-metadata-qa.mjs), which reads the limits from `lib/seo/rules.json`.

## Automated checks

Run on two builds of the branch: the production build (159 public pages) and the preview build (all 225 pages).

| Check | Before (main, 225 pages) | After: preview build (225) | After: production build (159) |
|---|---:|---:|---:|
| Titles missing | 0 | 0 | 0 |
| Titles under 30 | 0 | 0 | 0 |
| Titles over 60 | 112 | 0 | 0 |
| Descriptions missing | 0 | 0 | 0 |
| Descriptions under 70 | 3 | 0 | 0 |
| Descriptions over 160 | 40 | 0 | 0 |
| Duplicate titles | 0 | 0 | 0 |
| Duplicate descriptions | 0 | 0 | 0 |
| Titles with 'Prayagraj' twice | 30 | 0 | 0 |
| Titles with brand twice | 3 | 0 | 0 |
| Titles with both Prayagraj and Allahabad | 10 | 0 | 0 |
| Canonical missing or not self | 0 | 0 | 0 |
| Noindex page in sitemap | 0 | 0 | 0 |
| Sitemap URLs | 145 | – | 145 (same file, byte for byte) |
| Noindex pages | – | 80 (14 + 66 drafts) | 14 |
| Claim phrases (sent to human check) | – | 4 (all fine, see MEDICAL_CLAIM_REVIEW.md §1) | 1 (/terms 'no guarantee') |
| Hindi title but article `lang` not hi | – | 0 | 0 |

Robots, canonical, hreflang, H1 and `lang` were compared for all 225 pages before and after: **no differences**. The built title and description match `lib/seo/page-metadata.json` on 225 of 225 pages. `tsc --noEmit` passes.

## Display width

The CSVs include an estimated pixel width (`title_pixels_est`, roughly Arial 20px; Google's desktop title area is about 580–600px). 3 titles are estimated just over 580px, and all of them are 57 characters or fewer, so they may lose a word on desktop. These are estimates only; Google may also rewrite any title.

## Human review checklist

I read every title and description against the page's H1 and body summary, and asked:

* **Does it match the page?** Yes. Condition descriptions now name what each page actually covers instead of one shared template.
* **Is the primary keyword clear?** Keyword placement is in the CSV: 60 start the title, 57 contain it or all its main words, 77 partial, 16 policy/hub pages n/a, 14 Devanagari titles that answer a Roman-script search, and 1 guide (/guides/when-we-refer-you) where the keyword 'homeopathy limitations' is better left out of the title.
* **Is it simple?** Short words, about a 5th-grade level, no jargon. Hinglish pages got Hinglish metadata and Hindi pages got Devanagari. Two Hindi titles mixed scripts and were fixed.
* **Is it distinct?** No duplicates. Titles of pages that were competing were changed (see CANNIBALIZATION_REPORT.md).
* **No misleading claims:** see MEDICAL_CLAIM_REVIEW.md.
* **Right next step:** the CTA for each page is in PAGE_SEARCH_INTENT_MAP.csv. Emergency pages point to hospital / 112, not to booking.

## Known gaps

* `<html lang>` is `en-IN` on every page, because Next.js sets it once in the root layout. Hindi pages carry `lang="hi"` on the `<article>` and `og:locale hi_IN`. Making `<html lang>` change per page would need a route-group change to the layout, so I left it.
* 85 primary keywords are hypotheses and 16 policy/hub pages have none. Search Console data is needed to confirm them.
