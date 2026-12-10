/**
 * Localisation setup.
 * English lives at "/", Hindi at "/hi". To add a language (for example Urdu):
 *   1. add it to `locales` below with its prefix and html lang,
 *   2. copy lib/i18n/dictionaries/en.ts to <code>.ts and translate the values
 *      (TypeScript will flag any missing key),
 *   3. register it in lib/i18n/index.ts and add an app/<prefix>/page.tsx.
 */
export const locales = {
  en: { label: 'English', nativeLabel: 'English', prefix: '', htmlLang: 'en-IN', dir: 'ltr', intl: 'en-IN' },
  hi: { label: 'Hindi', nativeLabel: 'हिंदी', prefix: '/hi', htmlLang: 'hi-IN', dir: 'ltr', intl: 'hi-IN' },
} as const;

export type Locale = keyof typeof locales;
export const defaultLocale: Locale = 'en';
export const localeList = Object.keys(locales) as Locale[];

export function localeFromPath(pathname: string | null | undefined): Locale {
  if (!pathname) return defaultLocale;
  for (const l of localeList) {
    const p = locales[l].prefix;
    if (p && (pathname === p || pathname.startsWith(`${p}/`))) return l;
  }
  return defaultLocale;
}

/** English page paths that have a Hindi twin, and back. Add pairs here as pages are translated and published (never link to an unpublished page). */
export const translatedPaths: Array<{ en: string; hi: string }> = [
  { en: '/', hi: '/hi' },
];

/** Where the language switch should go from the current page. Falls back to the other home page. */
export function switchPath(pathname: string, to: Locale): string {
  const from = localeFromPath(pathname);
  if (from === to) return pathname;
  const pair = translatedPaths.find((p) => p[from] === pathname);
  if (pair) return pair[to];
  return to === 'en' ? '/' : '/hi';
}
