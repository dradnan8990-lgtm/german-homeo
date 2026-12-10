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

## Real tests run on 2026-12-10 (Google AI Overviews, logged-out browser in India)

8 questions were tested. The results are in `AI_SEARCH_QUERY_DATABASE.csv`, rows AI-121 to AI-128.

| Finding | Evidence | Action |
|---|---|---|
| The clinic **is** known to Google's AI for branded "who / where" questions | "Who is Dr Adnan Ahmad…" → German Homoeopathic Clinic, Kareli, 8808900768. "Where is German Homoeopathic Clinic Prayagraj" → a Mundera address | Keep NAP identical everywhere. Verify the addresses. |
| The website itself was **not cited** in any answer | Sources were Justdial, Practo, Instagram and Maps | Publish reviewed pages. Add Organization/Person schema with sameAs links. Keep the About and clinic-locations pages factual. |
| **Brand name confusion** | "Book a consultation at German Homoeopathic Clinic" returned unrelated clinics in Greater Noida and Ghaziabad | Always pair the name with "Prayagraj" and "Dr Adnan Ahmad". Use one consistent entity description. |
| **Address conflict** | AI shows "Shamim Market Colony, Mundera 211011"; the brief says "Singh Market" | Added to FACT_VERIFICATION #8 |
| Non-branded local answers ("best homeopathic doctor in Prayagraj", Hindi "prayagraj me homeopathy doctor") list only competitors | They rank by Google review volume and location (Civil Lines) | Verify the GBP for each real branch and ask for honest reviews without incentives. Content alone will not change the local pack. |
| Evidence questions get a consensus answer matching our guides | "Is homeopathy a replacement…" → "No", citing NCCIH and NHS | Our honest framing matches what AI systems already say |

ChatGPT, Perplexity and Gemini were **not** tested, because they need sign-in. Run those tests manually, using the rows marked NOT TESTED.
