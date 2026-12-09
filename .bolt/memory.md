# Project memory

## Product intent & audience

- Lead generation platform for Dr Adnan Ahmad, homeopathy doctor in Allahabad (Prayagraj), India
- Services: online + offline homeopathy consultation (India + international)
- Primary goals: high-quality leads (call, WhatsApp, form), Google ranking for high-intent homeopathy keywords, disease-specific page capture, long-term authority
- Content tone: Hinglish (simple Hindi + English mix)

## Brand personality & voice

- Trustworthy, authoritative medical professional
- Non-exaggerated claims; compliance-first medical messaging
- Every page pushes user toward contact/consultation CTA

## Visual design & UX direction

- Uses Tailwind CSS, shadcn/ui, lucide-react icons (per `.bolt/prompt`)
- Data-driven layout for disease pages: introduction, symptoms, causes, homeopathy approach, treatment, patient case, FAQ, CTA
- Responsive CTA strategy:
  - Mobile: single bottom action dock — online status, free-consultation message, WhatsApp button, Enquire Now button, safe-area spacing for device chrome
  - Desktop: floating phone/WhatsApp button stack + separate side consultation card
  - Separate floating buttons hidden on mobile to prevent overlap/collision
- Avoid multiple independent fixed-position CTA systems competing on small screens

## Decisions, constraints & rationale

- Next.js App Router with dynamic slug-based routing for disease pages and blog
- Data-driven architecture: diseases defined in JSON/data file, pages auto-generated — supports 1000+ pages, content updates without code changes
- Supabase as database for lead capture and consultation bookings
- Lead capture tracks: name, phone, problem, source (Google/Instagram/Direct), page URL, timestamp
- Sitemap auto-generated covering all disease pages, blog posts, static pages
- Structured data implemented: MedicalBusiness, Person (Dr Adnan Ahmad), FAQ, Breadcrumb schemas
- Internal linking: disease pages link to related diseases, blogs link to disease pages, "Related conditions" sections
- Compliance: disclaimer "Results may vary. Consult doctor before treatment.", privacy policy and terms pages created
- URL pattern for disease pages: `/{disease}-treatment-homeopathy-allahabad` or similar slug variants
- Blog engine with dynamic routes, categories, internal linking to disease pages
- Video integration: YouTube/Instagram embeds, per-disease video support, video gallery page
- Payment integration: placeholder only (optional)
- Mobile CTA overlap fixed by consolidating to bottom dock; floating stack restricted to desktop breakpoint

## Open questions & assumptions

- Phone and WhatsApp numbers are placeholders (+91-XXXXXXXXXX) — user needs to provide real numbers before launch
- No admin dashboard built; leads/bookings viewed directly in Supabase dashboard
- 23 disease pages currently generated; disease list in data file may need expansion for full long-tail coverage
- International consultation workflow and payment integration not yet specified