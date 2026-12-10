# Brief Coverage Matrix

Every section of the original brief, with what was done, where to find it, and what is still blocked. Last updated 2026-12-10 (commit 3).

**Status meanings**
- ✅ **Done**: built and tested.
- 🟡 **Built, awaiting review**: built, but it needs the doctor's or owner's approval before it goes live.
- ⛔ **Blocked**: needs access, facts or approval that I do not have.
- ➖ **Merged**: deliberately combined with another page to avoid duplicates.

## Part 1: Project rules and existing website

| § | Requirement | Status | Evidence |
|---|---|---|---|
| 1 | Inspect the repo (Next version, routes, disease pages, blog, Tailwind, Supabase, sitemap, robots, metadata, schema, CTAs, video, analytics, policies, design tokens) | ✅ | `TECHNICAL_SEO_AUDIT.md`, `SEO_MASTER_STRATEGY.md` §1 |
| 1 | Do not rebuild or replace the design or working features | ✅ | Same components and Tailwind tokens. Only claims and content changed. The pink highlight is dev-only and renders no markup in production (verified in the build output). |
| 1 | Backup/branch before changes; record the baseline build | ✅ | Baseline commit `048402a`, branch `seo-content-system`; baseline build in `LAUNCH_REPORT.md` §8 |
| 2 | Treat business info as unverified; produce a verification report for all 15 items | ✅ / ⛔ | `FACT_VERIFICATION_CHECKLIST.md` has 26 items. `lib/clinic.ts` shows only verified facts. Verification needs the owner. |
| 2 | Never publish unverified info as fact | ✅ | Phone, branches, hours, fees and experience are hidden until marked verified |
| 3 | Objectives: qualified enquiries, not traffic | ✅ | `LEAD_TRACKING_PLAN.md`, `CONVERSION_OPTIMIZATION_PLAN.md` |

## Part 2: Search research

| § | Requirement | Status | Evidence |
|---|---|---|---|
| 4 | Research from real sources | ✅ / ⛔ | Done: Google autocomplete, Google SERPs, PAA, YouTube suggestions, directories, competitors, AI tests. Blocked: Keyword Planner, Search Console and analytics (no access). Documented in `GOOGLE_SEARCH_RESEARCH.md`. |
| 4 | Never invent volume, CPC or difficulty; mark "Not verified" | ✅ | Every such field in `KEYWORD_MASTER.csv` says "Not verified" |
| 5 | Master keyword DB with all 35 fields, CSV and report | ✅ | `KEYWORD_MASTER.csv` (1,481 rows), `KEYWORD_CLUSTER_REPORT.md` |
| 6 | Modifier families: quality, location, appointment, trust, learning, cost, language | ✅ | Modifier column in `KEYWORD_MASTER.csv`. "best/top/top 10" all map to one honest page. Cost claims are blocked until fees are verified. |
| 7 | Allahabad/Prayagraj local universe, spelling variants, transliterations | ✅ | `LOCAL_KEYWORD_MAP.csv`, `HINGLISH_KEYWORD_DATABASE.csv`, `HINDI_KEYWORD_DATABASE.csv` |
| 8 | Branded and doctor entity cluster, consistent entity profile | ✅ | `BRANDED_KEYWORD_MAP.csv`; entity in `lib/clinic.ts` |
| 9 | 17 intents and 6 funnel stages | ✅ | `intent` and `funnel_stage` on every keyword and page |
| 10 | Clustering, one owner per intent | ✅ | `KEYWORD_CLUSTERS.csv` |
| 11 | SERP and competitor research | ✅ | `COMPETITOR_RESEARCH.md` |

## Part 3: Google and AI search strategy

| § | Requirement | Status | Evidence |
|---|---|---|---|
| 12 | Intent-led, helpful, crawlable, natural keyword placement | ✅ | Templates and pages. Titles and H1s carry the primary keyword once. |
| 13 | AI-search readiness: entity, direct answers, tables, sources, transcripts | ✅ | A "Short answer" box on every guide, tables, cited sources, video transcripts. `AI_SEARCH_READINESS.md` |
| 14 | AI question bank, with tests actually run | ✅ / ⛔ | 128 rows. **8 real Google AI Overview tests run 2026-12-10** (rows AI-121 to AI-128). ChatGPT, Perplexity and Gemini need sign-in and are marked NOT TESTED. |
| 15 | Canonical entity records: clinic, doctor, branch, service, author, condition, topic, article, video; central info source | ✅ | `lib/clinic.ts`, `lib/content/*`, `lib/content/videos.ts`, `lib/content/condition-guides.ts` |
| 16 | Google Business Profile audit | ⛔ | No GBP access. The owner checklist is in `LOCAL_SEO_STRATEGY.md` §3. The AI test found an address conflict (Shamim Market vs Singh Market). |

## Part 4: Content plan and pages

Built pages count only real routes that render. In production, only approved pages are visible.

| § | Group (plan target) | Built | Status | Notes |
|---|---|---|---|---|
| 17 | 200-page inventory | 200 planned, plus 27 new rows | ✅ | `CONTENT_INVENTORY_200.csv`, `URL_MAP_200.csv` (227 rows) |
| 18 | Clinic and doctor (15) | Home, About, Contact, Consultation, Clinic locations, Clinic FAQ, Care limitations, First consultation, What to bring, Online consultation, In-person visit, Privacy | 🟡 / ⛔ | The doctor qualification page, timings and fees are ⛔ until verified |
| 19 | Local and branch (15) | Clinic locations hub | ⛔ | Branch pages are deliberately not built until addresses are verified (brief: "only after address and branch status are verified"). No doorway pages. |
| 20 | Education and evidence (20) | 12 guides + the evidence sections inside condition pages | 🟡 | What is homeopathy; evidence and limits; myths and facts; vs conventional; emergencies; talking to your doctor; safety and quality; prescribed medicines; evaluating claims; placebo; clinical evidence; registration check. ➖ "Individualised consultation" and "what info the doctor asks" merged into the first-consultation guide. |
| 21 | Conditions (70) | 22 live condition pages fully rewritten; research for all 70 | 🟡 | `CONDITION_RESEARCH_70.csv` has every §21 field: variants, Hindi, Hinglish, symptoms, questions, urgency, evidence, standard care, appropriateness, reviewer, decision, plus a DMR Act flag. 9 serious pages and the weight page are noindexed. |
| 22 | Symptom and patient questions (25) | 12 | 🟡 | Warning signs, bleeding from the bottom, headache, fever over 3 days, hair-fall tests, cough over 3 weeks, stomach pain, joint pain, itchy rash, tiredness, fever in children, which doctor to see |
| 23 | Consultation and appointment (15) | 12 | 🟡 | Book, online, in-person, first visit, what to bring, organise reports, share medicines, questions to ask, follow-up, privacy, after the consultation, symptom diary. ➖ Cancellation is covered in the booking page; the symptom timeline in the diary. |
| 24 | Hindi and Hinglish (15) | 11 | 🟡 | Hindi: homeopathy kya hai, hospital kab, pehli consultation, reports, angrezi dawa saath, lakshan diary, 3 din bukhar. Hinglish: doctor kaise chune, appointment kaise lein, kab hospital, evidence kaise samjhein. Each has hreflang and links to its counterpart. |
| 25 | Blogs and decision guides (15) | 3 dedicated + 9 overlapping guides | 🟡 / ➖ | "Best homeopathic doctor in Prayagraj? 10 checks", "trustworthy clinic info", "vs conventional". Most of the brief's blog examples already exist as guides, so they were not duplicated. |
| 26 | Videos and resources (10) | 15 video pages + hub | 🟡 | Accurate title, description, auto-caption transcript, speaker, date, sources, thumbnail, summary, related links. 2 unsafe videos are excluded. Captions are YouTube's own. **Instagram reels need audio or notes.** |

## Part 5: Mapping

| § | Requirement | Status | Evidence |
|---|---|---|---|
| 27 | URL map with all 21 fields; stable slugs; no broken URLs | ✅ | `URL_MAP_200.csv`. All 22 legacy disease URLs kept. |
| 28 | Cannibalization ownership and report | ✅ | `CONTENT_CANNIBALIZATION_REPORT.md`. "best / top / top 10" → one page. |
| 29 | Pillars for 7 groups | ✅ | /guides (grouped by pillar), /diseases, /videos, /clinic-locations, /hi pages |
| 30 | Internal linking: breadcrumbs, parent, related, contextual, CTA | ✅ | Breadcrumbs plus schema on all templates. Related links now also cover condition pages and videos. `INTERNAL_LINKING_MAP.csv` |

## Part 6: Medical quality and trust

| § | Requirement | Status | Evidence |
|---|---|---|---|
| 31 | No cure, guarantee or stop-medicine claims; cite sources; evidence levels | ✅ | Legacy remedy and cure text replaced. Link-checked NHS, NHMRC, NCCIH, MedlinePlus and Cochrane sources. |
| 32 | 12-stage clinical workflow; the doctor approves before publishing | ✅ / ⛔ | Status model enforced in code. All medical pages await the doctor. |
| 33 | Condition template (19 parts) | ✅ | `condition-guides.ts` covers intro, when to see a doctor, red flags, diagnosis, standard care, self-care, evidence, consultation, questions, FAQs and sources |
| 34 | Plain language in EN, HI and Hinglish | 🟡 | Written simply. Hindi needs a native-speaker check. |
| 35 | Author, reviewer and trust pages; 9 policies | ✅ / ⛔ | Editorial, medical review, corrections, sources and disclaimer policies are published; privacy and terms exist. The doctor profile shows only verified facts. |
| 36 | Compliance research: ads, claims, testimonials, registration, telemedicine, privacy | ✅ | **`COMPLIANCE_REVIEW.md`**: NCH ethics regulations, Drugs and Magic Remedies Act Schedule, telemedicine guidelines, DPDP 2025, CCPA. 10 items flagged for a lawyer. |

## Part 7: Production system

| § | Requirement | Status | Evidence |
|---|---|---|---|
| 37 | 15 templates | ✅ | `CONTENT_TEMPLATES.md`. Code templates: ContentPageView, condition page, video page. |
| 38 | CMS with 9 statuses and all fields; nothing private exposed | ✅ | `lib/content/types.ts`. Drafts are hidden in production (verified). The Supabase table is in a migration that has **not** been applied. |
| 39 | AI-assisted workflow with no invented facts | ✅ | Pages state "Drafted with AI assistance"; reviewer fields stay empty until real review |
| 40 | Uniqueness; no mass templating | ✅ | Each page is hand-written for a distinct question; overlaps were merged |

## Part 8: Conversion

| § | Requirement | Status | Evidence |
|---|---|---|---|
| 41 | CTA per page | ✅ | A `cta` field on every page |
| 42 | Lead fields, UTM capture, no health data in URLs or analytics | ✅ / ⛔ | Code done. The Supabase migration is not applied (needs approval). |
| 43 | Conversion events; enquiry vs booked vs completed | ✅ | `LEAD_TRACKING_PLAN.md` |
| 44 | Mobile landing experience; consent; no competing floating CTAs | ✅ | Consent checkbox added. The existing dock was kept. |

## Part 9: Technical

| § | Requirement | Status | Evidence |
|---|---|---|---|
| 45 | Technical audit | ✅ / ⛔ | `TECHNICAL_SEO_AUDIT.md`. Core Web Vitals need the live site and PageSpeed. |
| 46 | Accurate schema; validate | ✅ / ⛔ | MedicalBusiness, Person, Article, FAQ (reviewed pages only), Breadcrumb, VideoObject (published plus transcript only). Rich Results Test needs a live URL. |
| 47 | Sitemap of published canonical pages only | ✅ | Verified: no drafts in the build's sitemap |
| 48 | Language routing, hreflang, switcher | ✅ | `/guides` (EN, Hinglish) and `/hi` (Hindi), hreflang alternates, "Also available in" switcher |

## Part 10: Expansion and launch

| § | Requirement | Status | Evidence |
|---|---|---|---|
| 49 | 1,000-page roadmap with the category caps | ✅ | `CONTENT_EXPANSION_1000.csv` (1,000 rows) |
| 50 | Phases A–F | A–D ✅; E ⛔ (approvals); F plan ✅ | `POST_LAUNCH_90_DAY_ROADMAP.md` |
| 50 | 33 deliverable files | ✅ | All 33 are in `seo/`, plus `COMPLIANCE_REVIEW.md`, `CONDITION_RESEARCH_70.csv` and this matrix |

## Execution rules (1–15)

| # | Rule | Kept? |
|---|---|---|
| 1 | Existing repo | ✅ |
| 2 | Design not replaced | ✅ |
| 3–5 | No invented search, business or medical data | ✅ ("Not verified" and "reported" labels throughout) |
| 6–7 | No fake rankings or reviews | ✅ |
| 8 | No unreviewed medical content published | ✅ (production shows drafts nowhere) |
| 9–10 | No translated duplicates or city doorways | ✅ |
| 11 | No broken indexed URLs | ✅ |
| 12 | No private data exposed | ✅ |
| 13 | No production deploy without approval | ✅ (not deployed) |
| 14 | No destructive DB operations | ✅ (migration not applied) |
| 15 | Only tested work reported as done | ✅ (tsc, build and route checks each round) |

## What still needs the owner

1. Approval to **push** the branch to GitHub, **apply** the Supabase migration, and **deploy**.
2. **Verification** of the facts in `FACT_VERIFICATION_CHECKLIST.md`, especially the registration number, experience, branch addresses (new conflict found), hours and fees.
3. **Doctor review** of every medical page and video transcript.
4. **Lawyer review** of the 10 items in `COMPLIANCE_REVIEW.md`, including the domain name and videos on Schedule diseases.
5. **Access** to Keyword Planner, Search Console, GBP and analytics to replace research hypotheses with measured data.
6. **Instagram reel** audio or notes, for transcripts.
