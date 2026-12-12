# Medical and advertising claim review

Date: 2026-12-12. **This is not legal advice.** Uncertain items are marked for review by a lawyer familiar with the Drugs and Magic Remedies (Objectionable Advertisements) Act 1954, the CCH / NCH regulations on professional conduct and advertising for homoeopathic practitioners, and the ASCI code.

## 1. New titles and descriptions

All 225 new titles and descriptions were checked by the QA script against the banned-phrase list in `lib/seo/rules.json` (permanent cure, guarantee, 100% cure, no side effects, risk-free, number one, top 3, best doctor, award, highly rated, cyst reduction, fertility improvement, and more). There were 4 matches, and a person checked each one. All 4 are fine:

* /guides/homeopathy-myths-and-facts: "it has no side effects" is quoted as a **myth**.
* /guides/how-to-evaluate-health-claims: "100% cure" is quoted as a **warning word**.
* /terms: "No guarantee of results" is a **disclaimer**.
* /blog/homeopathy-sugar-globules-explained: "No. 10 to 40" is a pill size (false match; the rule has been fixed).

Claim wording removed from metadata: "Can It Cure?" + city (arthritis, sinus), "Permanent Cure?" (allergic rhinitis), "Best Homeopathic Doctor in Prayagraj?" (choose-a-doctor guide), "Piles Ka Permanent Solution" / "Treatment Without Surgery", "PCOS Natural Treatment Homeopathy", "cysts reduce, fertility improve" (PCOS description), "Natural Treatment" and "Best" (hair fall).

## 2. Page bodies: urgent (live and indexed today)

An automatic scan of the main text of every page (`claim-scan-2026-12-12.json`) found these. **I did not edit page bodies**, because this task covers only metadata and the changes need the doctor.

| URL | Status | Problem | Risk |
|---|---|---|---|
| /blog/kya-homeopathy-effective-hai | Live, indexed | "Piles ke patients ... homeopathy se theek hue", "Chronic skin conditions ... homeopathy se permanently theek hui", "WHO ne homeopathy ko ... recognize kiya", "millions of patients" | **High**: permanent cure claim, misleading WHO claim, unsupported numbers |
| /blog/homeopathy-myths-facts | Live, indexed | "Meri 15 saal ki practice mein maine thousands of patients ko improve hote dekha hai" | **High**: unverified experience (records say 7 or 12 years) and unsupported patient numbers |
| /blog/hair-fall-naturally-best-treatment | Live, indexed | "Best" in the old title; 2024 Hinglish text never reviewed | Medium |
| /blog/homeopathy-vs-allopathy-difference | Live, indexed | "Best results tab aate hain jab dono systems milke use kiye jayein" with no evidence | Medium |
| /blog/pcos-natural-treatment-guide | Noindex | "Ovarian cysts reduce karne mein help karta hai", "natural pregnancy achieve hui hai many patients ne" | High (it's hidden, but still public) |
| /blog/piles-ka-permanent-solution | Noindex | H1 "Piles Ka Permanent Solution"; says surgery is often not needed | High (it's hidden, but still public) |
| Homepage + piles hub + other posts | Live | Show the card title "Piles Treatment Without Surgery: A Simple Patient Guide" | Medium: the claim wording shows on indexed pages |
| /videos/diabetes-control-reel-hindi | Draft | The reel caption says "reverse diabetes naturally" | High: never publish as it is |

**Recommendation (needs the owner's go-ahead):** noindex the first two posts, or take them down, until a doctor rewrites them. Change the "Piles Treatment Without Surgery" and "PCOS Natural Treatment" card titles in `lib/blog-data.ts`. These change what is public, so I haven't done them.

## 3. Topics on the Drugs and Magic Remedies Act schedule

Kidney stones, diabetes, PCOS/menstrual problems, thyroid (goitre), sexual health, obesity/weight, rheumatism/arthritis, prostate. The condition pages for kidney stone, diabetes, PCOS/thyroid, sexual health and weight **stay noindexed**. The joint-pain hub and the arthritis/prostate posts are live and only teach (no treatment promise), but they still need doctor and legal sign-off. Their new metadata makes no treatment claim.

## 4. Doctor profile facts

No title or description states the years of practice, registration number, specialisation, awards, ratings, patient counts or the BHMS degree, because none of these is verified (`lib/clinic.ts`: qualification "reported", registration and experience "pending"). The About page also calls the doctor "he". The doctor's pronouns haven't been confirmed, so please check that wording.

## 5. Count

* Pages needing medical review: **208** (all health pages; no review is recorded on any page).
* Pages with risky body wording found by the scan: **34** (most are safe uses such as "Can homeopathy cure diabetes? No."). **8** need action (table above).
