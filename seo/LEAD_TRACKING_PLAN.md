# Lead Tracking Plan

## Implemented in code (tested locally only)

| Piece | File | What it does |
|---|---|---|
| First-touch attribution | `lib/attribution.ts` | Captures utm_source/medium/campaign/term/content, landing page, referrer into sessionStorage (`gh_attr_v1`) |
| Events | `lib/track.ts`, `components/ConversionTracker.tsx` | Pushes to `window.dataLayer`: `phone_click`, `whatsapp_click`, `directions_click`, `lead_form_submit`, `appointment_request_submit`, `consultation_page_view`, `branch_select` |
| Consent | `components/ConsentCheckbox.tsx` + API | Forms need a ticked consent box; API rejects without it |
| Lead fields | `app/api/lead`, `app/api/consultation` | Saves attribution, consent, preferred branch/language. Falls back to old columns if migration not applied |
| DB migration | `supabase/migrations/20261210000000_…sql` | Adds columns + lead `status` pipeline. **Not applied — needs approval** |

## Not done (needs access)

- Google Tag Manager / GA4 container: `dataLayer` events exist but no GTM/GA4 ID is installed. Add the container, then create GA4 events from the dataLayer names and mark `phone_click`, `whatsapp_click`, `lead_form_submit`, `appointment_request_submit` as key events.
- Google Business Profile call/direction insights: read monthly from GBP.

## Lead status pipeline (after migration)

new → contacted → qualified / not_qualified → appointment_booked → appointment_completed / no_show → closed. Staff update status in Supabase; this lets us report leads → appointments by source and landing page.

## Privacy

No health details are sent to analytics. Event payloads contain only page path and link type. Form messages stay in Supabase (RLS: no public read).

## Monthly report

Leads by source, by landing page, by branch; phone/WhatsApp clicks; lead → appointment rate; top pages by leads.
