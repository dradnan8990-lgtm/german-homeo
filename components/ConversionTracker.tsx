'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { captureAttribution } from '@/lib/attribution';
import { track } from '@/lib/track';

/**
 * One delegated listener for the whole site, so existing CTA components keep working
 * unchanged. Detects tel:, WhatsApp and map links, plus elements with data-track.
 */
export default function ConversionTracker() {
  const pathname = usePathname();

  useEffect(() => {
    captureAttribution();
  }, []);

  useEffect(() => {
    if (pathname === '/consultation') track('consultation_page_view');
  }, [pathname]);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      const el = (e.target as HTMLElement | null)?.closest('a,button') as HTMLAnchorElement | HTMLButtonElement | null;
      if (!el) return;
      const placement =
        el.getAttribute('data-placement') || (el.closest('header') ? 'header' : el.closest('footer') ? 'footer' : 'body');
      const explicit = el.getAttribute('data-track');
      if (explicit) {
        track(explicit as Parameters<typeof track>[0], { placement });
        return;
      }
      const href = el instanceof HTMLAnchorElement ? el.href : '';
      if (href.startsWith('tel:')) track('phone_click', { placement });
      else if (/wa\.me|whatsapp\.com/.test(href)) track('whatsapp_click', { placement });
      else if (/google\.[^/]+\/maps|maps\.app\.goo\.gl|goo\.gl\/maps/.test(href)) track('directions_click', { placement });
    }
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);

  return null;
}
