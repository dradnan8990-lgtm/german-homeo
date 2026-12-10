# Content Templates

Templates guide structure; they must not produce identical pages. Each page needs its own real information. All templates map to the `ContentPage` type (`lib/content/types.ts`): `summary` = short answer, `sections[]` = H2 blocks, `faqs`, `sources`, `related`, `cta`.

Common header on every page: H1 · "Written by / Medically reviewed by / Updated" · Short answer box. Common footer: Sources · Related guides · Disclaimer line · CTA.

## 1. Doctor profile (`/about`)
Who · verified qualification + institution · registration number + register · verified years in practice · clinic role · languages · how consultations work · photo (owned, consented) · contact. *Only verified facts.*

## 2. Clinic page
What the clinic is · branches (verified) · timings · what to expect · accessibility · photos · contact.

## 3. Branch page / section
Address · map link · landmarks · route from railway station/bus stand · days the doctor attends · phone · parking · photos. *Publish only if branch-specific info exists; else keep as a section.*

## 4. Appointment page
How to book (call/WhatsApp/form) · what happens next · what to bring · cancellation · privacy · form with consent.

## 5. Consultation guide
Before · during · after · questions to ask · related prep guides.

## 6. Condition education
Short answer · what it is · symptoms · causes · **when to see a doctor** · **red flags** · how doctors evaluate it · established care · **what the evidence says about homeopathy** · limitations · questions for your doctor · safe next steps · FAQs · sources · reviewer. *Skip irrelevant sections.*

## 7. Symptom question
Short answer · common causes (not a diagnosis) · urgent signs · which doctor to see · what to note before the visit · tests a doctor may discuss.

## 8. Homeopathy evidence page
Question · what major bodies say (table) · why positions differ · limitations · safe use · sources.

## 9. Comparison / decision guide
Decision the reader faces · criteria table · red flags · how to check · no fabricated rankings.

## 10. Blog article
Real question from search/enquiries · answer first · sections · sources · link to pillar.

## 11. Hindi article (`/hi/`)
Natural Devanagari, written for Hindi readers (not literal translation) · same safety meaning as English · `hreflang` to English twin if both published.

## 12. Hinglish article
Roman Hindi + common English medical words · conversational · distinct examples · links to English/Hindi versions (no hreflang).

## 13. Video transcript page
Owned video only · accurate title · summary · speaker + date · full transcript (from the actual audio) · captions · sources · related guides · `VideoObject` schema. *No transcript invented; no page with only an embed.*

## 14. FAQ page
Real questions (search + enquiries) · short factual answers · links to full guides. FAQ schema only if eligible and matching visible text.

## 15. Patient preparation guide
Checklist · why each item matters · printable version.
