# Publishing QA Checklist

Run for every page before changing its status to `published`.

## Content
- [ ] Medical review signed off (MEDICAL_REVIEW_CHECKLIST) — reviewer + date filled in the record.
- [ ] One primary intent; cluster owner checked (no cannibalisation).
- [ ] Short answer at top; simple language.
- [ ] Sources linked and working.
- [ ] No unverified business facts (phone, fee, hours, experience) in text.
- [ ] Hindi/Hinglish reviewed by a native speaker.

## SEO
- [ ] Title ≤ ~60 chars, unique; meta description ≤ ~155 chars, no claims.
- [ ] One H1; logical H2s.
- [ ] Canonical = own URL. hreflang only for equivalent en↔hi pages that are both published.
- [ ] 3+ internal links in, 2+ out (INTERNAL_LINKING_MAP).
- [ ] Images: owned or licensed, descriptive alt, compressed.

## Technical
- [ ] `npx tsc --noEmit` clean.
- [ ] `npx next build` passes.
- [ ] Page returns 200; appears in `/sitemap.xml`; robots = index.
- [ ] Schema validates (Rich Results Test) after deploy.
- [ ] Mobile view checked; CTA works; form submits (test lead deleted afterwards).

## After publishing
- [ ] Request indexing in Search Console.
- [ ] Add to the content inventory with status `built-published` and the next review date.
