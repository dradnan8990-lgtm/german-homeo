'use client';

/**
 * First-touch attribution, stored in sessionStorage only (no cookies, no third parties).
 * Never stores health information. UTM values are length-limited and sanitised.
 */
export interface Attribution {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_term: string;
  utm_content: string;
  landing_page: string;
  referrer: string;
}

const KEY = 'gh_attr_v1';
const clean = (v: string | null) => (v ?? '').replace(/[^\w\-. :/]/g, '').slice(0, 120);

export function captureAttribution(): void {
  if (typeof window === 'undefined') return;
  try {
    if (sessionStorage.getItem(KEY)) return;
    const q = new URLSearchParams(window.location.search);
    let ref = '';
    try {
      ref = document.referrer ? new URL(document.referrer).hostname : '';
    } catch {
      ref = '';
    }
    const a: Attribution = {
      utm_source: clean(q.get('utm_source')),
      utm_medium: clean(q.get('utm_medium')),
      utm_campaign: clean(q.get('utm_campaign')),
      utm_term: clean(q.get('utm_term')),
      utm_content: clean(q.get('utm_content')),
      // path only: query strings may contain personal data
      landing_page: window.location.pathname.slice(0, 300),
      referrer: ref.slice(0, 200),
    };
    sessionStorage.setItem(KEY, JSON.stringify(a));
  } catch {
    /* storage unavailable: attribution is optional */
  }
}

export function getAttribution(): Partial<Attribution> {
  if (typeof window === 'undefined') return {};
  try {
    return JSON.parse(sessionStorage.getItem(KEY) || '{}');
  } catch {
    return {};
  }
}
