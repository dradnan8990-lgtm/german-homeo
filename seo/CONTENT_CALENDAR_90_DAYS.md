# 90-Day Content Calendar

Start date assumes the business facts are verified in week 1. Nothing is published until it passes MEDICAL_REVIEW_CHECKLIST and PUBLISHING_QA_CHECKLIST. Pace is set by the doctor's review capacity (estimate: 3–4 pages per week). Treat it as a plan, not a promise.

## Weeks 1–2: Foundation (trust first)

| Task | Owner | Output |
|---|---|---|
| Verify phone, WhatsApp, branches, hours, fee, qualification, registration, experience | Clinic | Set `status: 'verified'` in `lib/clinic.ts` |
| Review and publish the About page with verified credentials | Doctor | `/about` |
| Publish `/clinic-locations` once 1+ branch verified | Clinic + dev | Indexable branch info |
| Claim/clean up the Google Business Profile (name, category, hours, photos) | Clinic | GBP matches website |
| Medical review of 4 core guides: what-is-homeopathy, evidence-and-limitations, when-to-seek-urgent-medical-care, homeopathy-with-prescribed-medicines | Doctor | Status → published |

## Weeks 3–4: Consultation journey

- first-homeopathy-consultation, what-to-bring-to-your-appointment, symptom-diary, how-to-choose-a-homeopathic-doctor.
- Hindi: hi/homeopathy-kya-hai, hi/turant-hospital-kab-jaayein (native-language review).
- Hinglish: guides/homeopathy-doctor-kaise-chune.
- Publish the guides hub when the first non-policy guide is live.

## Weeks 5–8: Rewrite legacy disease pages (highest existing traffic potential)

Order (most common enquiries / demand observed in autocomplete): piles → hair fall → skin (eczema/psoriasis) → acne → migraine → allergic rhinitis → arthritis → warts → fissure/fistula → leucorrhoea → alopecia areata → gastric. Each rewrite uses the "Condition education" template, removes cure language, adds red flags and sources, then is reviewed.

## Weeks 9–10: Serious-condition pages (education + referral)

PCOS (split from thyroid), thyroid, kidney stone, diabetes, asthma, anxiety/depression, child health hub. Remove noindex only after review.

## Weeks 11–12: Blog clean-up and measurement

- Rewrite the 6 legacy blog posts per CONTENT_CANNIBALIZATION_REPORT.
- First Search Console review: queries, impressions, CTR, pages not indexed. Re-prioritise the next 90 days from **measured** data.

## Weekly rhythm

Mon: pick pages from inventory · Tue–Wed: draft + sources · Thu: doctor review · Fri: QA + publish + request indexing.
