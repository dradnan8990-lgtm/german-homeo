# Phase 1: audit and premium homepage

Date: 2026-12-11. Branch: `ux-redesign`. Master brief: [docs/master-brief.md](master-brief.md).

## 1. Architecture audit (before)

- Next.js 13.5 app router, React 18, TypeScript, Tailwind 3. Design-system parts live in `components/ds/` (Button, Section, Card, Field, PhoneField, FormStatus).
- `lib/clinic.ts` is the one source for clinic facts. Each fact has a status, and only `verified` facts show on the site. Before Phase 1 the phone was `reported` and WhatsApp `pending`, so no Call or WhatsApp buttons appeared anywhere.
- One homepage view (`components/home/HomeView.tsx`) renders English `/` and Hindi `/hi` from the dictionaries in `lib/i18n/dictionaries/`.
- Two different lead forms: a short callback form (`components/LeadForm.tsx`, with a free-text problem box) and a long consultation form (`app/consultation/ConsultationForm.tsx`, many fields including medical details).
- Leads go to `/api/lead` (Supabase). Attribution (UTM, landing page, referrer, consent) is already captured by `lib/attribution.ts`.

## 2. UX audit (before)

Desktop and mobile screenshots: `phase1/before-*`.

| Problem | Where | Fix in Phase 1 |
|---|---|---|
| Header crowded on phones: avatar, name, clinic name, language link and menu | Header | Logo (name + "Homeopathic doctor"), one Call button, menu. Language switch moved into the menu on phones |
| H1 small on phones (about 32px) and not the clear local keyword | Hero | H1 "Homeopathic Doctor in Prayagraj (Allahabad)", 38px on phones and 62px on desktop |
| Subtitle long and vague | Hero | Names Dr Adnan Ahmad, the clinic, Mundera, Kareli, Prayagraj and the main problems treated |
| Too many hero buttons, none for Call or WhatsApp | Hero | One primary (Book) and one secondary (WhatsApp), plus the phone number as a text link |
| Flat, plain CTA boxes | Homepage | Four bold ad-style cards: WhatsApp, Call, Book, Callback |
| No clinic addresses or maps on the homepage | Homepage | "Two clinics in Prayagraj" section, a card for each location |
| Flat line icons for health topics | Homepage | Six original medical-diagram cards (hair follicle, skin layers, digestive system, lungs, knee, kidney) |
| Homepage too long: videos, visit steps, what to bring, patient stories | Homepage | Moved to About. Homepage is now 8 sections |
| Long consultation form asked for medical details | /consultation | Replaced by the one short form |

## 3. What changed

**Facts** (`lib/clinic.ts`)
- Phone and WhatsApp +91 88089 00768 are verified (the owner confirmed them on 2026-12-10, and they match the Google Maps listing).
- Mundera address verified: 34/2, Grand Trunk Road, Ponghat Pul, Mundera, Prayagraj, Uttar Pradesh 211011, India. The map uses the listing's coordinates.
- Kareli address is still pending. The Maps link supplied for Kareli opens the Mundera listing, so Kareli shows "Address coming soon" and no map.
- The Dhoomanganj branch from the first brief is set inactive, because the master brief names only Mundera and Kareli.

**One short enquiry form** (`components/LeadForm.tsx`), used in the homepage, the slide-in callback panel and /consultation:
- Fields: name, mobile with country code, contact by WhatsApp or phone call, an optional short message (200 characters) and consent.
- Hidden data: source, UTM campaign, landing page, referrer, date (server time), topic, clinic location and contact method.
- Errors show beside each field and focus moves to the first problem. Success, error and "not switched on" states are all handled.
- Spam trap: a hidden `website` field. If it is filled in, `/api/lead` answers "ok" and saves nothing.
- No medical history is asked for.

**New components**
- `components/home/AdCtaCards.tsx`: ad-style action cards.
- `components/home/OurLocations.tsx`: location cards with their own map, directions, Call, WhatsApp and Book. Also used on /clinic-locations.
- `components/diagrams/MedicalDiagrams.tsx`: 6 original SVG diagrams. `lib/media/diagrams.ts` records the source, licence and review status of each one. All are "awaiting medical review", and the page says a doctor is checking them.
- `components/home/ConditionDiagramCards.tsx`: diagram, name, one line and "Read health guide →".

**Pages**
- Homepage order: hero, CTA cards, locations, health guides, consultation options, doctor intro with checked facts, FAQ, final enquiry form.
- About: now has the video library, visit steps and "before your visit".
- Footer: both clinics and the phone number.
- /clinic-locations: rebuilt with the new location cards.

**Design system additions**: ad card style, location card, diagram card, contact-method chips, an elevated form card for dark sections, and a bigger display H1 scale.

## 4. Tests

- `tsc --noEmit`: pass. `next lint`: no warnings. `npm run build` (with the review-claim check): pass.
- axe-core (WCAG 2.2 AA and best practice) at 320, 390 and 1366 px on /, /hi, /about, /consultation (en and hi), /clinic-locations and a condition page: 0 violations after fixes.
- No sideways scrolling on any page at 320 px.
- Every tel link is `tel:+918808900768` and every WhatsApp link is `https://wa.me/918808900768`.
- Form, with `/api/lead` mocked (no real data sent): empty submit shows 3 errors and focuses the name field. A short number shows a length error. Error 500, 503 "not switched on" and success all show the right message. The payload carries contact method, clinic, UTM source and campaign, landing page and consent.
- The Mundera map loads in the browser on Grand Trunk Road, Mundera.

## 5. Open issues (need the owner)

1. Kareli: please send the Google Maps link for the Kareli listing itself. The link you sent opens Mundera.
2. Diagrams: these are original drawings. Dr Adnan (or another doctor) should check them. In Phase 2 we can also use licensed medical art (for example Servier Medical Art, CC BY 4.0), but only if you approve.
3. Clinic timings, consultation fee, qualification, registration number and years in practice are still not confirmed, so they show as "being checked".
4. The live site does not have this redesign yet. Nothing goes live without your yes.
5. Online form saving needs Supabase keys set on the live server.
