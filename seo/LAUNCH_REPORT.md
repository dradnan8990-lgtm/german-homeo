# Launch Report — SEO content system

Date: 2026-12-10 · Branch: `seo-content-system` · Repo remote: https://github.com/dradnan8990-lgtm/adnan.git
**Not deployed. Not pushed (awaiting approval). Supabase migration not applied.**

## 1. What was researched

- Google autocomplete (gl=in, en + hi) for ~150 seed queries plus expansions → `research/raw/autocomplete_2026-12-10.json`. These are **observed suggestions, not search volumes**. Volumes are "Not verified" everywhere (no Keyword Planner / Search Console access).
- Competitor and brand-collision scan (other "German homeo clinic" businesses, other "Dr Adnan Ahmad"s) → COMPETITOR_RESEARCH.md.
- Public listings for business facts (Justdial, IDBF, Bajaj, Instagram) → FACT_VERIFICATION_CHECKLIST.md. Conflicts found (experience 7 / ~12 / 15+ years).
- Medical sources for evidence statements: NHS, NCCIH, NHMRC 2015, National Center for Homeopathy, Ministry of AYUSH, MoHFW telemedicine guidelines, MedlinePlus.

## 2. Keywords: measured vs hypothesis

`KEYWORD_MASTER.csv` — 1,481 rows: **1,424 observed** in Google autocomplete, **57 hypotheses** (marked; need Search Console). No row has an invented volume or ranking. Split files: English 1,271 · Hindi 46 · Hinglish 164 · Local 157 · Branded 55 · Long tail 1,120 · 55 clusters.

## 3. What was implemented (code)

- `lib/clinic.ts` single fact source with verification status; only verified facts render or go into schema.
- Removed fabricated ratings, patient counts, testimonials, `AggregateRating`, placeholder videos, "24x7 / Free / Online now", cure language in meta.
- Content system (`lib/content/*`) with workflow statuses; new routes `/guides/[slug]`, `/hi/[slug]`, `/policies/[slug]`, `/guides`, `/clinic-locations`.
- 11 drafted pages (8 English, 2 Hindi, 1 Hinglish) + 5 published policies.
- Review overlay for 22 legacy disease pages (9 serious ones noindexed).
- Per-page canonical, metadataBase, hreflang (en↔hi live pairs only), sitemap of indexable URLs only, robots.
- Lead tracking: UTM first-touch attribution, dataLayer events, consent (enforced server-side), branch/language fields, API fallback if migration not applied.
- Non-destructive migration file (ADD COLUMN IF NOT EXISTS + new table with RLS).
- Design unchanged (same components, colours, layout).

## 4. Not implemented / blocked

| Item | Blocker |
|---|---|
| Real search volumes, rankings, CTR | No Keyword Planner / Search Console |
| GBP optimisation | No GBP access |
| GTM/GA4 installation | No container ID |
| Applying DB migration | Needs your approval |
| Push to GitHub | Needs your approval |
| Production deploy | Needs your approval |
| AI-search visibility testing | Manual; 120 test rows prepared, all "NOT TESTED" |
| Schema validation on live URLs | Needs deploy |
| Remaining 170+ inventory pages | Need doctor review capacity; planned in CONTENT_CALENDAR_90_DAYS |

## 5. Pages

**Published now (safe, no medical claims):** 5 policies — medical-disclaimer, editorial-policy, medical-review-policy, corrections-policy, sources-policy.

**Need doctor review before publishing (built, noindex, 404 in production):**
guides/what-is-homeopathy · homeopathy-evidence-and-limitations · first-homeopathy-consultation · what-to-bring-to-your-appointment · when-to-seek-urgent-medical-care · how-to-choose-a-homeopathic-doctor · homeopathy-with-prescribed-medicines · symptom-diary · homeopathy-doctor-kaise-chune (Hinglish) · hi/homeopathy-kya-hai · hi/turant-hospital-kab-jaayein.

**Legacy pages still live but awaiting review:** 22 disease pages (13 indexable with claim-free meta, 9 noindexed: kidney stone, PCOS/thyroid, diabetes, asthma/allergy, depression/anxiety, liver, child diseases, sexual health, recurring fever) and 6 blog posts (2 noindexed).

## 6. Business details needing verification

Phone +91-8808900768 (reported) · WhatsApp number · email · hours · consultation fee · the 3 branch addresses (Dhoomanganj, Mundera, Kareli) and which are active · doctor's BHMS institution, registration number, years of experience, languages · Instagram handles. See FACT_VERIFICATION_CHECKLIST.md. Until verified, the site sends visitors to /contact and /consultation instead of showing them.

## 7. Technical issues remaining

Stock images presented near clinic content · Next.js 13.5.1 is old (upgrade separately) · Supabase realtime "critical dependency" build warning (harmless, pre-existing) · outdated browserslist data · Core Web Vitals not measured.

## 8. Commands run and results

| Command | Result |
|---|---|
| `npx tsc --noEmit` | Pass, 0 errors |
| `rm -rf .next && npx next build` | Pass. 51 static pages. Warnings: Supabase realtime dependency expression, browserslist outdated |
| `npx next start -p 3006` + curl checks | `/`, `/about`, `/contact`, `/consultation`, policies, disease pages → 200 index · `/guides`, `/clinic-locations`, `/videos`, kidney-stone page, piles blog → 200 **noindex** · draft `/guides/what-is-homeopathy`, `/hi/homeopathy-kya-hai` → **404** in production |
| `/sitemap.xml` | 30 URLs: 8 core, 13 disease, 4 blog, 5 policies. No drafts, no noindexed pages |
| `/robots.txt` | Allow /, Disallow /api/, sitemap + host |
| Homepage grep for `aggregateRating`, `dQw4w9WgXcQ`, `24x7`, `Free Consultation`, `permanent cure` | 0 matches |
| `npx next dev -p 3005` | Running for review (drafts visible with a draft banner in dev) |

Not tested: form submission to the real Supabase database (would write to production data), live deploy, schema validators.

## 9. Next actions

1. You: confirm the business facts → we set them to `verified`.
2. You: approve push of `seo-content-system` to GitHub.
3. Doctor: review the 4 core guides first (CONTENT_CALENDAR_90_DAYS weeks 1–2).
4. You: approve the Supabase migration, then deploy (separately approved).
5. Give Search Console + GBP access so keywords move from "observed" to "measured".

## Update 2026-12-10 (round 2: depth, videos, honest "best" targeting)

Tested: `npx tsc --noEmit` passed; `npx next build` passed (only the existing Supabase warning). In the production build, no draft guide or video pages are generated, `/videos` is noindex, the sitemap has no draft URLs, and the dev-only pink "CHANGED" highlight produces no markup.

- **Condition pages (22):** legacy cure, "no surgery" and remedy/timeline text replaced by `lib/content/condition-guides.ts`. Each page now has when to see a doctor, warning signs, diagnosis, standard care, self-care, an honest evidence note, consultation info, questions to ask, FAQs and link-checked NHS sources. Awaiting medical review.
- **Videos:** `lib/content/videos.ts`, `/videos` hub, `/videos/[slug]`.
  - 14 YouTube videos ("The Homeopath 07") and 3 Instagram reels are recorded.
  - Transcripts are YouTube's auto-generated Hindi captions, stored verbatim in `content/video-transcripts/`. They are labelled as uncorrected.
  - Two videos are excluded as not for the website: appendicitis patient testimonial, and the infant home-remedy kit.
  - VideoObject schema is emitted only on published pages that have a transcript.
- **Guides:** 7 existing guides expanded (`pages-extra.ts`), and 16 new drafts added (`pages-new.ts`) across the consultation, decision, evidence, symptom, Hindi and Hinglish groups.
- **"Best doctor" intent:** the "how to choose" guide now targets "best homeopathic doctor in Prayagraj / Allahabad" honestly. It says there is no official ranking and gives 10 checks. The keyword map and URL map are updated.
- **Facts:** the institution "Govt. Homoeopathic Medical College" is recorded as *reported* (from the Instagram bio), not verified. Fact checks for video ownership and consent have been added.

Still pending: medical review of everything, the doctor's corrections to the transcripts, Instagram reel audio or notes, the business-fact verification, push to GitHub, the Supabase migration, and the production deploy (none of these are approved yet).

## Update 2026-12-10 (round 3: full brief coverage)

See `BRIEF_COVERAGE_MATRIX.md`, which maps every section of the brief to its status and evidence.

- `COMPLIANCE_REVIEW.md` added (§36): 10 items flagged for legal review, including Drugs and Magic Remedies Act Schedule diseases and the domain name. `/weight-management-homeopathy-treatment` was switched to noindex (obesity is a Schedule item).
- 22 more draft pages added (`pages-new2.ts`), covering education, clinic FAQ, care limits, consultation, 7 symptom pages, and Hindi/Hinglish.
- `CONDITION_RESEARCH_70.csv` covers all §21 fields for 70 conditions.
- 8 real Google AI Overview tests were run (AI-121 to AI-128). They found an address conflict for the Mundera branch and brand-name confusion with unrelated "German" clinics.
- Videos now have sources and legal flags. Related links now include condition pages and videos.

Tests: `npx tsc --noEmit` passed. `npx next build` passed (exit 0). Production output has no draft pages, no highlight markup and no draft URLs in the sitemap. On dev, all new routes return 200.
