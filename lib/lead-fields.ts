/** Server-side sanitisation for lead attribution fields (no health data, length-limited). */
const s = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export function attributionFields(body: Record<string, unknown>) {
  return {
    utm_source: s(body.utm_source, 120),
    utm_medium: s(body.utm_medium, 120),
    utm_campaign: s(body.utm_campaign, 120),
    utm_term: s(body.utm_term, 120),
    utm_content: s(body.utm_content, 120),
    landing_page: s(body.landing_page, 300),
    referrer: s(body.referrer, 200),
    consent: body.consent === true,
    consent_at: body.consent === true ? new Date().toISOString() : null,
  };
}

/**
 * True when Supabase rejected the insert because the new attribution columns do not exist yet
 * (migration 20261210000000 not applied). Callers then retry with the legacy column set,
 * so existing lead capture never breaks.
 */
export function isMissingColumnError(error: { code?: string; message?: string } | null): boolean {
  if (!error) return false;
  return error.code === '42703' || error.code === 'PGRST204' || /column .* does not exist|Could not find the .* column/i.test(error.message ?? '');
}
