# Keyword Cluster Report

Data: `KEYWORD_MASTER.csv` (1,481 rows: 1,424 autocomplete-observed + 57 hypotheses), `KEYWORD_CLUSTERS.csv` (55 clusters).
Language split: English 1,271 · Hinglish 164 · Hindi 46. Search volumes: **Not verified** for all rows.

## How clusters were formed

Rules in `research/scripts/build_keyword_db.py`, in priority order: brand/doctor entity → branch locality → other locality (no page) → local doctor/clinic intent → appointment/contact → cost → condition → education sub-topics. SERP overlap could not be measured (no SERP tool), so clustering is by intent + topic + geography. **Automated classification needs a human pass** — some noise remains (e.g. regional-language suggestions like "…in tamil").

## Core clusters and canonical owners

| Cluster | Primary keyword | Canonical owner | Notes |
|---|---|---|---|
| CL-LOC-01 Homeopathic doctor/clinic Prayagraj | homeopathy doctor allahabad | `/` | Also owns "best…", "top 10…", Prayagraj/Allahabad, doctor/clinic, homeopathy/homoeopathy variants |
| CL-LOC-03 Choosing a doctor | how to choose homeopathic doctor | `/guides/how-to-choose-a-homeopathic-doctor` | Hinglish twin `/guides/homeopathy-doctor-kaise-chune` (different language experience) |
| CL-LOC-10/11/12 Branch areas | kandhaipur prayagraj / ponghat pul mundera / 16 market kareli | `/clinic-locations#…` | Sections, not separate pages, until verified and genuinely useful |
| CL-LOC-20 Other localities | homeopathic doctor in naini allahabad | none | **Do not create** — no branch there |
| CL-BRAND-01 Brand | german homeo clinic | `/` (later `/clinic`) | Collides with other clinics → always add Prayagraj |
| CL-BRAND-02 Doctor | dr adnan ahmad | `/about` | Collides with other doctors → "homeopath Prayagraj" |
| CL-CON-01 Consultation | online homeopathy consultation | `/guides/first-homeopathy-consultation` | `/online-consultation` once verified |
| CL-CON-04 Appointment/contact | — | `/contact` + `/consultation` | |
| CL-CON-05 Fees | homeopathy consultation fees | `/consultation` (later `/consultation-fees`) | Only with verified fees |
| CL-EDU-01 What is homeopathy | what is homeopathy and how it works | `/guides/what-is-homeopathy` | Hindi twin `/hi/homeopathy-kya-hai` (hreflang) |
| CL-EDU-02 Evidence & safety | homeopathy evidence | `/guides/homeopathy-evidence-and-limitations` | Absorbs side effects, placebo, myths; legacy blog posts consolidate here |
| CL-EDU-03 With/vs conventional | homeopathy vs allopathy | `/guides/homeopathy-with-prescribed-medicines` | Legacy `/blog/homeopathy-vs-allopathy-difference` overlaps (see cannibalisation report) |
| CL-EDU-04/05 Medicine use & diet | homeopathic dawa / homeopathy diet plan | planned guides | High Hinglish/Hindi demand |
| CL-EDU-99 General | — | review manually | 211 mixed questions (many medicine-name queries — not a target) |
| CL-COND-* (40 clusters) | e.g. piles treatment in allahabad | existing 22 condition URLs; `PLANNED: /conditions/*` for the rest | Serious conditions: education-only |

## Modifier findings

- **best / top / top 10 / famous** → one intent, owned by `/`. No ranking pages; no fabricated "top doctor" lists.
- **near me** → same as local intent; served by GBP + `/` + `/clinic-locations`.
- **fees / cost / charges** → `CL-CON-05`; publish only verified, owner-approved fees. "Free consultation" claims removed from site.
- **reviews / photos** → brand cluster; real photos and genuine Google reviews (never incentivised) are the answer, not on-site fake testimonials.
- **side effects / evidence / vs allopathy** → education clusters with honest evidence framing.

## Spelling variants

`homoeopathy/homeopathy`, `homoeopathic/homeopathic`, `doctor/dr`, `allahabad/prayagraj`, singular/plural are normalised (`normalized_keyword`) and mapped to the same owner. No variant pages.
