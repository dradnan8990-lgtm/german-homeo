# Technical SEO Audit

Stack: Next.js 13.5.1 App Router, Tailwind, Supabase, Netlify. Audit of the code as found, and what was changed on branch `seo-content-system`. Live-site checks (Core Web Vitals, real index coverage) need Search Console / PageSpeed access and were **not** done.

## Found and fixed

| Issue | Severity | Fix |
|---|---|---|
| Global canonical in layout pointed every page to the homepage | High | Removed; each page sets its own canonical (`alternates.canonical`) |
| No `metadataBase` | Medium | Added in `app/layout.tsx` |
| Fabricated `AggregateRating`, ratings, patient counts, testimonials | High (trust + Google policy) | Removed from schema and UI |
| `tel:`/`wa.me` placeholder links | High (conversion) | Central `telHref()`/`waHref()`; fallback to /contact until verified |
| Video page with placeholder YouTube IDs | Medium | Replaced with noindex "coming soon" page |
| Title bug "$Book" on disease pages | Low | Fixed |
| Global `keywords` meta | Low | Removed (ignored by Google) |
| Cure claims on 22 disease pages | High (YMYL) | Review overlay; 9 serious pages noindexed; claim-free meta descriptions |
| Blog markdown `#` rendered as second H1 | Low | Rendered as H2 |
| Sitemap listed every page incl. unreviewed | Medium | Sitemap includes only indexable URLs |
| `/api/` crawlable | Low | Disallowed in robots |

## Still open

| Issue | Note |
|---|---|
| Stock images (Pexels) used as clinic photos | Replace with owned photos; alt text now says "illustrative" |
| No `hreflang` on legacy pages | Not needed (single language); added on new en↔hi pairs |
| Core Web Vitals unknown | Run PageSpeed / CrUX after deploy |
| Next.js 13.5.1 is old | Upgrade separately (security patches); not done here to avoid breaking the design |
| No 404 custom page review | Default works (verified 404 on /guides/nope) |
| Index coverage of legacy URLs unknown | Needs Search Console |

## URL safety

No existing URL was removed or renamed. New URLs live under `/guides/`, `/hi/`, `/policies/`, `/clinic-locations`. `dynamicParams = false` makes unknown slugs 404 rather than render empty pages.
