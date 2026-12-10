'use client';

import { useReportWebVitals } from 'next/web-vitals';

/**
 * Real-user Core Web Vitals (LCP, INP, CLS, FCP, TTFB) from visitors' own phones and computers.
 * Sent to window.dataLayer as `web_vitals` events, so GA4 / Tag Manager can report the 75th percentile.
 * No personal data is sent.
 */
export default function WebVitals() {
  useReportWebVitals((metric) => {
    if (typeof window === 'undefined') return;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'web_vitals',
      metric_name: metric.name,
      metric_value: Math.round(metric.name === 'CLS' ? metric.value * 1000 : metric.value),
      metric_rating: (metric as { rating?: string }).rating ?? '',
      metric_id: metric.id,
      page_path: window.location.pathname,
    });
  });
  return null;
}
