# Metadata audit and fix: final report

Date: 12 December 2026 · Branch: `seo-metadata-optimization` (from `main` at 277c72b) · Nothing is deployed.

## 1. What was checked

* All **225 built pages**, built twice from `main`: a production build (159 public pages) and a preview build with drafts (`CONTENT_PREVIEW=1`, 225 pages). Titles, descriptions, robots, canonical, hreflang, `lang` and H1 were read from the built HTML (`scripts/seo/extract_built_metadata.py`). Baseline: `baseline-metadata-2026-12-12.json`.
* The live homepage was fetched on 12 Dec 2026 and matches the `main` build.
* The counts in the earlier audit were still correct: 145 in sitemap, 14 live but noindex, 66 drafts (44 guides, 7 Hindi, 15 videos); 46 live titles over 60 characters, 35 live descriptions over 160, 2 under 70.

## 2. Why the titles were long (root cause)

`app/layout.tsx` had a title template `%s | German Homoeopathic Clinic, Prayagraj`. Every page that set a plain string title got this suffix. Many page titles already ended with "| Prayagraj" or contained the clinic name, so titles repeated the city and the brand, and `/blog` showed the brand twice.

Other source problems found:

| Where | Problem |
|---|---|
| `lib/content/disease-review.ts` / `lib/diseases.ts` | One description template for all 22 condition pages ("common signs, causes, danger signs ... German Homoeopathic Clinic, Prayagraj (Allahabad). Simple, honest facts."), 169 to 195 characters |
| `lib/blog-questions/seo.ts` | 20 descriptions end with "From homeopathic doctor Dr Adnan Ahmad, Prayagraj" |
| `app/videos/[slug]/page.tsx` | Description was `summary.slice(0, 155)`, so it stopped in the middle of a word |
| Static pages (about, contact, etc.) | They did not set Open Graph, so every share card used the homepage title |
| Hindi blog posts | `og:locale` was `en_IN` |
| 6 legacy 2024 blog posts | Titles like "... \| Dr Adnan Ahmad Blog \| German Homoeopathic Clinic, Prayagraj" (93 to 105 characters). The body is Hinglish but the title was English |

## 3. What the code does now

* `app/layout.tsx`: the template is now just `%s`, so nothing is added to any title.
* `lib/seo/page-metadata.json`: one reviewed title and description for every URL (225 entries), plus its language.
* `lib/seo/metadata.ts`: `withSeo(path, base)` applies that entry to the title (as `absolute`), the description, Open Graph and Twitter. It never changes robots, canonical or hreflang. A page without an entry keeps its own title, with no suffix added. `trimToWord()` cuts a fallback description at a word break.
* Wired into: the 12 static pages, `app/[slug]` (conditions), `app/blog/[slug]`, `components/ContentPageView.tsx` (guides, Hindi pages, policies) and `app/videos/[slug]`.
* `lib/seo/rules.json` + `lib/seo/rules.ts`: the length limits (30–60 for titles, 70–160 for descriptions, with targets of 45–58 and 120–155) and the list of banned claim phrases. You can change these numbers in one place.
* `scripts/seo-metadata-qa.mjs` (`npm run seo:qa`): checks every built page.
* `scripts/seo/build_reports.py` (`npm run seo:reports`): rebuilds the JSON and all the CSVs from `scripts/seo/records.py`.

Not changed: routes, design, H1s, page bodies, robots/noindex, canonicals, hreflang and the sitemap. I checked this by comparing all 225 pages before and after, and the production sitemap is the same, byte for byte.

## 4. Research sources and limits

| Source | Used? | Notes |
|---|---|---|
| Google Search Console | No | No access from this environment. **Connect it next**; it is the only source of real query data |
| Google Keyword Planner | No | No access. **No search volume is given anywhere**; every volume cell says "Not measured" |
| Google / YouTube autocomplete | Yes | 1,481 phrases collected 2026-12-10 (`seo/KEYWORD_MASTER.csv`). I couldn't reach the autocomplete host again today (blocked by the network) |
| Live SERP spot checks | Yes, 2026-12-12 | "homeopathic doctor in Prayagraj", "best homeopathy doctor Allahabad" and the brand + doctor name. Results are mostly directories (docindia, lybrate, bajajfinservhealth, medibuddy, threebestrated). The clinic site did not appear in these results |
| People Also Ask, Trends, competitor content | Partly | From the earlier research in `seo/GOOGLE_SEARCH_RESEARCH.md` and `seo/COMPETITOR_RESEARCH.md` |
| Patient enquiry language | No | None was supplied |

Evidence labels used: **Observed** (the phrase appeared in autocomplete; volume unknown), **Hypothesis** (a seed or brief phrase with no evidence yet), **Not verified**. Nothing is labelled "Measured", because nothing was measured.

## 5. Final numbers

| # | Item | Result |
|---|---|---|
| 1 | Metadata records reviewed | **225** (145 live in sitemap, 14 live noindex, 66 drafts) |
| 2 | Titles changed | **135** (55 live in sitemap, 14 live noindex, 66 drafts). 90 kept because they were already clear and the right length |
| 3 | Descriptions changed | **98** (59 live in sitemap, 14 noindex, 25 drafts) |
| 4 | Keyword clusters | **58** cluster IDs over 1,610 unique phrases (1,523 observed, 87 hypothesis). Split into local (174), branded (70), English (1,393), Hindi (46) and Hinglish (171) files |
| 5 | Pages needing medical review | **208** (every health page; no doctor review is recorded on any page yet) |
| 6 | Pages needing business verification | **18** (hours, fees, registration, experience, branches, email) |
| 7 | Pages that should stay noindex | **14 live noindex + all 66 drafts**. Nothing was unhidden |
| 8 | Drafts ready for review | **47** ready for medical review (12 videos + 35 guides/Hindi pages); **6** wait on business facts; **8** should be merged, not published; **5** stay unpublished (3 reels with no transcript, 2 Hinglish duplicates). See `PUBLISHING_RECOMMENDATIONS.md` |
| 9 | Code changed | Section 3 above |
| 10 | Still to do | Section 6 below |

Before and after (all 225 pages):

| | Before | After |
|---|---|---|
| Live titles over 60 characters | 46 | **0** |
| Live descriptions over 160 | 35 | **0** |
| Live descriptions under 70 | 2 | **0** |
| Average title length | 74 | **49** |
| Titles with "Prayagraj" twice | 15 in sitemap | **0** |
| Titles in the 45–58 target | – | 191 of 225 |
| Descriptions in the 120–155 target | – | 135 of 225 (the rest are 70–119: short but complete; I didn't pad them) |
| Duplicate titles / descriptions | 0 | 0 |

## 6. Still to do (needs people or access)

1. **Doctor review** of the 4 live Hinglish 2024 posts that contain unsupported claims (see `MEDICAL_CLAIM_REVIEW.md`). This is the most urgent item.
2. **Owner facts:** clinic hours, fees, registration number, years of practice (7 vs 12 conflict), clinic email, the Kareli map link, and whether Dhoomanganj is open.
3. **Search Console:** connect it, then replace the hypothesis keywords with real queries. Only 29 pages have observed long-tail phrases right now.
4. **H1s:** the recommendations are in the CSV but were not applied, because they change visible page text.
5. **Merges** listed in `CANNIBALIZATION_REPORT.md`: none were done, because each needs a content decision first.
6. **Visible card titles** of two hidden posts ("Piles Treatment Without Surgery", "PCOS Natural Treatment") still show on the homepage and the piles page as related-post links. That is page text, not metadata, so I left it.
