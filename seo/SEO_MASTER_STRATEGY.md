# SEO Master Strategy — besthomeopathydoctorinallahabad.com

German Homoeopathic Clinic · Dr Adnan Ahmad · Prayagraj (Allahabad), Uttar Pradesh
Prepared: 2026-12-10 · Branch: `seo-content-system`

> No rankings, leads, or AI recommendations are promised. This is a foundation for discoverability, trust and qualified enquiries.

## 1. Situation (what I found)

| Area | Finding | Action taken |
|---|---|---|
| Codebase | Next.js 13.5.1 App Router, Tailwind, shadcn/ui, Supabase (`leads`, `consultations`), Netlify | Kept. No redesign. |
| Contact | Phone/WhatsApp were placeholders (`+91-XXXXXXXXXX`) — every call/WhatsApp CTA was broken | Central `lib/clinic.ts`; CTAs fall back to on-site forms until the number is verified |
| Trust claims | Site showed "4.9★ / 500+ reviews", "10,000+ patients", "15+ years", "MD (Homeopathy)", fake testimonials and patient stories, and emitted a fake `AggregateRating` in schema | All removed. Only verified facts render or go into schema |
| Medical claims | "Permanent cure", "completely safe / no side effects", "without surgery" on many pages | Titles/metas/FAQ answers softened; serious-condition pages noindexed; review banner on all legacy medical pages |
| Domain | Code used `dradnanahmad.com` | Canonicals, sitemap, robots now use `https://besthomeopathydoctorinallahabad.com` |
| Videos | Gallery embedded placeholder YouTube IDs (not clinic videos) | Replaced with honest "coming soon" page, noindex |
| Brand collision | "German Homoeopathic Clinic" is used by many unrelated clinics (Patna, Agra, Dehradun, Belgaum, Kitchener…) and "Dr Adnan Ahmad" matches other specialists | Entity strategy always pairs brand + Prayagraj + doctor; see LOCAL_SEO_STRATEGY |

## 2. Goal hierarchy

1. **Qualified enquiries** (calls, WhatsApp, appointment requests) from Prayagraj/Allahabad.
2. **Branded clarity**: "German Homoeopathic Clinic Prayagraj" and "Dr Adnan Ahmad homeopath Prayagraj" resolve unambiguously to this clinic.
3. **Non-branded local visibility** for the core intent cluster `CL-LOC-01` (homeopathic doctor/clinic Prayagraj/Allahabad).
4. **Trustworthy education** that answers real questions honestly (including homeopathy's evidence limits) and routes people to the right care.

## 3. Architecture

| Pillar | Hub URL | Owns |
|---|---|---|
| Clinic & doctor | `/` , `/about` | Core local doctor intent, brand, doctor entity |
| Local | `/clinic-locations` (+ verified branch sections) | Branch addresses/directions — only verified branches |
| Consultation | `/guides/first-homeopathy-consultation`, `/consultation`, `/contact` | Appointment, preparation, fees (when verified) |
| Education & evidence | `/guides` → `/guides/what-is-homeopathy` | What homeopathy is, evidence, safety, with/without other medicines |
| Conditions | `/diseases` (+ existing 22 URLs, future `/conditions/*`) | Condition education with standard-care + evidence framing |
| Symptoms & safety | `/guides/when-to-seek-urgent-medical-care` | Red flags and patient questions |
| Hindi / Hinglish | `/hi/*` (Devanagari), `/guides/*` with `hi-Latn` | Distinct language experiences, not duplicates |
| Trust | `/policies/*` | Disclaimer, editorial, medical review, corrections, sources |

**URL rules:** lowercase, hyphenated, stable, no dates. Existing indexed URLs (22 disease pages, 6 blog posts) are kept as-is; no redirects were needed.

**Language strategy:** English default at root; Hindi under `/hi/`; Hinglish lives in `/guides/` with `lang="hi-Latn"`. `hreflang` links only genuine EN↔HI equivalents when both are published. Hinglish has no hreflang (no distinct locale) — it is linked contextually.

## 4. Content system

- Typed repository: `lib/content/types.ts` (`ContentPage`) with workflow statuses `draft → in-research → awaiting-sources → awaiting-medical-review → awaiting-seo-review → approved → published → needs-update → archived`.
- Only `published` renders in production (`lib/content/index.ts`). Drafts render in `next dev` or with `CONTENT_PREVIEW=1`, always noindex, never in sitemap.
- Same schema as the proposed `content_pages` table (`supabase/migrations/20261210000000_…sql`, **not applied**), so content can move to the database for 1,000+ pages without changing routes.
- Legacy disease pages get a review overlay: `lib/content/disease-review.ts`.

## 5. Research approach and its limits

| Source | Status |
|---|---|
| Google autocomplete (gl=in) | **Done** — 367 queries, 1,424 observed phrases, raw data in `research/raw/` |
| YouTube autocomplete | **Done** (same run) |
| Directory/SERP observation | Partial — via web search results (see GOOGLE_SEARCH_RESEARCH, COMPETITOR_RESEARCH) |
| Google Keyword Planner | **Not available** — all volumes "Not verified" |
| Google Search Console / Analytics | **Not connected** — no impressions/clicks/rank data |
| Google Business Profile | **Not accessible** — audit is a checklist for the owner |
| AI-search tests | **Not run** — 120 test cases prepared in AI_SEARCH_QUERY_DATABASE.csv |

## 6. Priorities (next 90 days)

1. Owner verifies facts (FACT_VERIFICATION_CHECKLIST) → flip statuses in `lib/clinic.ts` → phone/WhatsApp/branches go live.
2. Doctor reviews the 11 built drafts → publish.
3. Connect Search Console + GA4/GTM; claim/clean Google Business Profiles per verified branch.
4. Rewrite the 9 noindexed serious-condition pages as education + referral pages.
5. Publish in waves per CONTENT_CALENDAR_90_DAYS, gated by review capacity.

## 7. Deliverables index

All in `/seo/`: strategy & research (`*_RESEARCH.md`, `*_STRATEGY.md`), data (`*.csv`), governance (`MEDICAL_*`, `FACT_VERIFICATION_CHECKLIST.md`, `PUBLISHING_QA_CHECKLIST.md`), technical (`TECHNICAL_SEO_AUDIT.md`, `SCHEMA_AUDIT.md`, `SITEMAP_INDEXING_PLAN.md`), conversion (`LEAD_TRACKING_PLAN.md`, `CONVERSION_OPTIMIZATION_PLAN.md`), and `LAUNCH_REPORT.md`.

Regenerate data: `python research/scripts/collect_autocomplete.py` → `python research/scripts/build_keyword_db.py` → `python research/scripts/build_inventory.py`.
