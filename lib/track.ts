'use client';

/**
 * Conversion events (LEAD_TRACKING_PLAN.md).
 * Rules: event names and params never contain names, phone numbers or health conditions.
 * Events go to window.dataLayer (Google Tag Manager / GA4 if the owner installs it).
 * A click is an *intent* event, never counted as a booked appointment.
 */
export type TrackEvent =
  | 'phone_click'
  | 'whatsapp_click'
  | 'directions_click'
  | 'lead_form_start'
  | 'lead_form_submit'
  | 'appointment_request_submit'
  | 'consultation_page_view'
  | 'branch_select';

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function track(event: TrackEvent, params: Record<string, string> = {}): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, page_path: window.location.pathname, ...params });
}
