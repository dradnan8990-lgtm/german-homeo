# AI Search Readiness

No claim is made that any AI system will mention or cite the clinic. **AI visibility has not been tested** — 120 test cases (24 questions × 5 platforms) are prepared in `AI_SEARCH_QUERY_DATABASE.csv` with status "NOT TESTED".

## What AI systems need to understand the clinic — and what is in place

| Need | Implementation | Status |
|---|---|---|
| Who the doctor is | `/about`, Person schema (`worksFor` clinic), credentials shown only when verified | Built; credentials pending |
| What the clinic is | MedicalClinic schema, consistent name, `areaServed` Prayagraj/Allahabad | Built |
| Where it operates | `/clinic-locations`, `department` per verified branch | Built; branches pending |
| Services actually available | Consultation pages; online consultation only once confirmed | Partly blocked |
| What each page explains | "Short answer" box at top of every guide; descriptive H2s; tables | Built (template) |
| Who reviewed it | "Written by / Medically reviewed by / Updated" line; `MedicalWebPage` schema with `reviewedBy`, `lastReviewed` once reviewed | Built |
| Evidence | Sources list with links and access dates on every guide; `citation` in schema | Built |
| Limitations | Evidence page, urgent-care page, disclaimer on every guide | Built (drafts) |
| How to contact | `/contact`, `/consultation`, telephone in schema once verified | Pending phone |

## Writing rules for AI-readable pages

- Lead with a 2–4 sentence direct answer.
- One topic per page; H2s phrased as the questions people ask.
- Name entities fully the first time ("German Homoeopathic Clinic in Prayagraj (Allahabad)").
- Use tables for comparisons; lists for steps and red flags.
- Cite sources next to claims; no invented citations; no fake AI testimonials.
- Same facts in English, Hindi and Hinglish versions.

## Testing protocol (manual)

1. Logged-out/incognito, location Prayagraj if the tool allows.
2. Ask the exact question from the CSV; save the full answer and cited URLs.
3. Record: mentioned? cited? accuracy? missing info? → recommended page improvement.
4. Repeat monthly after pages are published; compare.

## Risks noted

- Name collisions (other "German homeo clinics", other "Dr Adnan Ahmad"s) can cause AI answers to merge entities. Consistent NAP + schema + GBP reduce this.
- Old site content with cure claims may already be cached by AI systems; corrections take time to propagate.
