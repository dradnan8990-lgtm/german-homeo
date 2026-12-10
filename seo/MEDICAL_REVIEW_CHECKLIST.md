# Medical Review Checklist

Reviewer: a registered doctor who actually reads the full page. AI never approves medical content. Record the result in the page's record (`medicalReviewer`, `reviewedOn`, `nextReviewDue`, `status`).

## Workflow stages

1. Keyword research → 2. Intent review → 3. Outline → 4. Sources collected → 5. First draft → **6. Medical review** → 7. Evidence & safety review → 8. Language review (Hindi/Hinglish) → 9. SEO review → 10. Compliance review (if claims/ads) → 11. Publication approval → 12. Scheduled re-review (6–12 months).

## Checklist (all must be ✔ to publish)

**Accuracy**
- [ ] Every factual claim matches a cited source.
- [ ] Sources are reputable, linked and dated; none invented.
- [ ] Evidence level stated correctly (established / limited / none / traditional).

**Safety**
- [ ] Red flags / urgent-care signs present where relevant.
- [ ] "Do not stop prescribed medicine" message present.
- [ ] No advice that could delay necessary care.
- [ ] Special groups handled (children, pregnancy, elderly, chronic illness).

**Claims**
- [ ] No cure / permanent / guarantee / "no side effects" / "without surgery" claims.
- [ ] No testimonials, case stories or outcomes without documented consent and accuracy.
- [ ] Doctor credentials mentioned only if verified.

**Clarity & language**
- [ ] Short answer at top is correct and complete.
- [ ] Simple language; medical terms explained.
- [ ] Hindi/Hinglish version has the same meaning (native reviewer signed off).

**Page metadata**
- [ ] Author, reviewer name, review date shown.
- [ ] Next review date set.

## Sign-off record

| Page ID | URL | Reviewer | Date | Result (approve / changes / reject) | Next review |
|---|---|---|---|---|---|
| | | | | | |

## Currently awaiting review

- 11 built drafts in `lib/content/pages-en.ts` and `pages-hi.ts` (see LAUNCH_REPORT).
- 22 legacy disease pages (`lib/content/disease-review.ts`), 9 of them noindexed until rewritten.
- 6 legacy blog posts (2 noindexed).
