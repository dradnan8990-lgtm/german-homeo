/**
 * Opens the one site-wide booking dialog (components/booking/BookingDialog.tsx).
 * Any button on the site can call this. The older 'open-enquiry-slider' event is
 * still understood, so existing buttons keep working.
 */
export const OPEN_BOOKING = 'open-booking';

export type BookingDetail = { concern?: string; from?: string };

export function openBooking(detail: BookingDetail = {}): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent<BookingDetail>(OPEN_BOOKING, { detail }));
}
