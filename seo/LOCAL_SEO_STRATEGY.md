# Local SEO Strategy

## 1. Entity and NAP

Single source of truth: `lib/clinic.ts`. Nothing renders publicly until its status is `verified`.

| Field | Canonical form (once verified) |
|---|---|
| Name | German Homoeopathic Clinic (same spelling everywhere: site, GBP, Justdial, IDBF, Instagram) |
| Doctor | Dr. Adnan Ahmad, homeopathic doctor (BHMS — pending verification) |
| City | Prayagraj (Allahabad), Uttar Pradesh |
| Phone | One primary number per branch (reported: 8808900768 — pending) |
| Website | https://besthomeopathydoctorinallahabad.com |

**Disambiguation is critical.** Autocomplete shows "German homeo clinic" in Patna, Agra, Dehradun, Belgaum, Nagaon, Kitchener (Canada), and "Dr Adnan Ahmad" neurosurgeon/gastroenterologist/psychiatrist. Always write "German Homoeopathic Clinic, Prayagraj" and "Dr Adnan Ahmad, homeopath in Prayagraj".

## 2. Branches

| Branch | Reported address | Status | Page decision |
|---|---|---|---|
| Dhoomanganj | GR World, Kandhaipur Mod | reported | Section on `/clinic-locations` once verified; own page only with branch-specific hours/photos/directions |
| Mundera | Ponghat Pul, Singh Market | reported (Justdial "Second Branch") | same |
| Kareli | 16 Market | reported | same |

Rules: no branch page or schema `department` until address + active status are verified. No pages for localities without a branch (Civil Lines, Katra, Naini have search demand but **no branch** → do not target with pages; GBP proximity handles them).

## 3. Google Business Profile audit (owner action — no access)

For each real, staffed branch:

- [ ] Find existing/duplicate profiles (search "German Homoeopathic Clinic Prayagraj", "German homeo clinic Kareli/Mundera/Dhoomanganj" on Maps). Merge or remove duplicates via GBP support.
- [ ] Claim and verify ownership.
- [ ] Name exactly "German Homoeopathic Clinic" (no keyword stuffing like "Best Homeopathy Doctor").
- [ ] Primary category: "Homeopath"; secondary only if accurate (e.g. "Alternative medicine practitioner").
- [ ] Address and map pin checked on site.
- [ ] Phone = branch's real number; website = `/clinic-locations#<branch>` or `/`; appointment URL = `/consultation`.
- [ ] Hours incl. holidays; services list matching the website (no cure claims).
- [ ] Real photos: exterior signage, entrance, waiting area, doctor (with consent).
- [ ] Reviews: ask genuinely and equally; never incentivise, never gate, never write reviews; reply politely without disclosing health details.
- [ ] Doctor practitioner listing only if Google guidelines allow (solo practitioner at a clinic).

## 4. Citations

Make NAP identical on Justdial, IDBF, Bajaj Finserv Health, Practo/Lybrate (if used), Instagram bios. The Bajaj profile's "7 years" must match the verified figure.

## 5. On-site local signals

- `/` owns "homeopathic doctor/clinic Prayagraj/Allahabad" with both city names, real clinic info, visible NAP once verified.
- `/clinic-locations` lists verified branches with map links, hours, landmarks.
- `MedicalClinic` schema with `areaServed` Prayagraj/Allahabad; `department` per verified branch.
- Hindi page for local intent `/hi/prayagraj-clinic` after verification.

## 6. Measurement

GBP Insights (calls, direction requests, website clicks) per branch monthly; Search Console queries containing "prayagraj|allahabad|german homo"; on-site `phone_click`, `whatsapp_click`, `directions_click` events.
