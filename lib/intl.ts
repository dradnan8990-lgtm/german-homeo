/**
 * INTERNATIONAL CONSULTATION CONFIG
 * ---------------------------------
 * Phone formats, time zones, currency and consultation eligibility by country.
 *
 * Regulatory rule: a consultation service is only offered in a country after it has passed
 * review (laws on cross-border telemedicine differ by country). `online` must be 'approved'
 * before the site offers online visits to people in that country. Today NO country outside
 * India is approved, and online visits inside India are still 'pending' until the clinic
 * confirms it follows the CCH Telemedicine Practice Guidelines (see lib/clinic.ts).
 *
 * To open a country: set its `online` to 'approved', record the review in `reviewNote`.
 */

export type ReviewStatus = 'approved' | 'pending' | 'not-offered';

export interface Country {
  code: string; // ISO 3166-1 alpha-2
  name: string;
  nameHi: string;
  dial: string;
  /** Digits in a national mobile number (without the country code). */
  digits: [min: number, max: number];
  example: string;
  timeZone: string;
  currency: string;
  /** In-clinic visit in Prayagraj: open to anyone who can travel. */
  clinicVisit: true;
  /** Online consultation with someone living in this country. */
  online: ReviewStatus;
  reviewNote: string;
}

export const CLINIC_TIME_ZONE = 'Asia/Kolkata';
export const CLINIC_CURRENCY = 'INR';

export const countries: Country[] = [
  { code: 'IN', name: 'India', nameHi: 'भारत', dial: '+91', digits: [10, 10], example: '98765 43210', timeZone: 'Asia/Kolkata', currency: 'INR', clinicVisit: true, online: 'pending', reviewNote: 'CCH Telemedicine Practice Guidelines 2020 apply. Waiting for clinic to confirm registration and process.' },
  { code: 'AE', name: 'United Arab Emirates', nameHi: 'संयुक्त अरब अमीरात', dial: '+971', digits: [9, 9], example: '50 123 4567', timeZone: 'Asia/Dubai', currency: 'AED', clinicVisit: true, online: 'not-offered', reviewNote: 'Not reviewed.' },
  { code: 'SA', name: 'Saudi Arabia', nameHi: 'सऊदी अरब', dial: '+966', digits: [9, 9], example: '50 123 4567', timeZone: 'Asia/Riyadh', currency: 'SAR', clinicVisit: true, online: 'not-offered', reviewNote: 'Not reviewed.' },
  { code: 'QA', name: 'Qatar', nameHi: 'क़तर', dial: '+974', digits: [8, 8], example: '3312 3456', timeZone: 'Asia/Qatar', currency: 'QAR', clinicVisit: true, online: 'not-offered', reviewNote: 'Not reviewed.' },
  { code: 'KW', name: 'Kuwait', nameHi: 'कुवैत', dial: '+965', digits: [8, 8], example: '500 12345', timeZone: 'Asia/Kuwait', currency: 'KWD', clinicVisit: true, online: 'not-offered', reviewNote: 'Not reviewed.' },
  { code: 'OM', name: 'Oman', nameHi: 'ओमान', dial: '+968', digits: [8, 8], example: '9212 3456', timeZone: 'Asia/Muscat', currency: 'OMR', clinicVisit: true, online: 'not-offered', reviewNote: 'Not reviewed.' },
  { code: 'NP', name: 'Nepal', nameHi: 'नेपाल', dial: '+977', digits: [10, 10], example: '984 1234567', timeZone: 'Asia/Kathmandu', currency: 'NPR', clinicVisit: true, online: 'not-offered', reviewNote: 'Not reviewed.' },
  { code: 'GB', name: 'United Kingdom', nameHi: 'यूनाइटेड किंगडम', dial: '+44', digits: [10, 10], example: '7400 123456', timeZone: 'Europe/London', currency: 'GBP', clinicVisit: true, online: 'not-offered', reviewNote: 'Not reviewed.' },
  { code: 'US', name: 'United States', nameHi: 'अमेरिका', dial: '+1', digits: [10, 10], example: '201 555 0123', timeZone: 'America/New_York', currency: 'USD', clinicVisit: true, online: 'not-offered', reviewNote: 'Not reviewed.' },
  { code: 'CA', name: 'Canada', nameHi: 'कनाडा', dial: '+1', digits: [10, 10], example: '416 555 0123', timeZone: 'America/Toronto', currency: 'CAD', clinicVisit: true, online: 'not-offered', reviewNote: 'Not reviewed.' },
];

export const DEFAULT_COUNTRY = countries[0];

export function getCountry(code: string | undefined | null): Country {
  return countries.find((c) => c.code === code) ?? DEFAULT_COUNTRY;
}

/** Countries where online visits have passed review. Only these may be offered online. */
export function onlineCountries(): Country[] {
  return countries.filter((c) => c.online === 'approved');
}

/** Returns an error key, or null when the national number looks right. */
export function validatePhone(country: Country, national: string): 'required' | 'length' | null {
  const digits = national.replace(/\D/g, '');
  if (!digits) return 'required';
  // Accept a leading 0 trunk prefix (common in India and the UK) and strip it.
  const d = digits.replace(/^0+/, '');
  if (d.length < country.digits[0] || d.length > country.digits[1]) return 'length';
  return null;
}

/** E.164-style string, e.g. +919876543210 */
export function toE164(country: Country, national: string): string {
  return `${country.dial}${national.replace(/\D/g, '').replace(/^0+/, '')}`;
}

/** Time zones offered in the picker: one per supported country, plus the visitor's own. */
export function timeZoneOptions(extra?: string): string[] {
  const set = new Set(countries.map((c) => c.timeZone));
  if (extra) set.add(extra);
  return Array.from(set);
}

/** "2:30 pm" in a given zone for a given date. */
export function formatTime(date: Date, timeZone: string, locale = 'en-IN'): string {
  return new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit', timeZone }).format(date);
}

/** Money in the visitor's locale. The clinic charges in INR; never show converted fees as fact. */
export function formatMoney(amount: number, currency = CLINIC_CURRENCY, locale = 'en-IN'): string {
  return new Intl.NumberFormat(locale, { style: 'currency', currency, maximumFractionDigits: 0 }).format(amount);
}

export function currencySymbol(currency = CLINIC_CURRENCY, locale = 'en-IN'): string {
  return new Intl.NumberFormat(locale, { style: 'currency', currency }).formatToParts(0).find((p) => p.type === 'currency')?.value ?? currency;
}
