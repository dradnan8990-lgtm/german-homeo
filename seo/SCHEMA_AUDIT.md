# Schema Audit

All JSON-LD is generated in `components/StructuredData.tsx` from `lib/clinic.ts`. Only facts with `status: 'verified'` are emitted. Today almost nothing is verified, so schema is deliberately minimal.

| Schema | Where | Before | Now |
|---|---|---|---|
| MedicalBusiness / MedicalClinic | Layout (all pages) | Included fake `aggregateRating`, unverified hours/phone | `MedicalClinic`; name, url; phone, address, hours, departments (branches) only when verified; no rating |
| Person (doctor) | About | Unverified qualification and experience | Name + `worksFor`; `hasCredential` only when verified |
| MedicalWebPage | New guides | — | Only when the page is published: `citation` (sources), `reviewedBy`, `lastReviewed` |
| FAQPage | Disease pages | Emitted on unreviewed cure-claim FAQs | Emitted only when the page is reviewed and the FAQ matches visible text. Note: Google shows FAQ rich results mainly for authoritative health/government sites; value is mostly for AI/answer engines |
| BreadcrumbList | Content pages, disease pages | Partial | All new content pages |
| Review / AggregateRating | — | Fake | **Removed.** Do not add self-serving review markup (Google ignores/penalises it) |
| VideoObject | — | — | Add only for owned videos with transcripts |

## Validation

- Validate with Google Rich Results Test and validator.schema.org after deploy (needs live URL; **not done**).
- Re-check whenever a fact in `lib/clinic.ts` changes to verified.
