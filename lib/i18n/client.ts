'use client';

import { usePathname } from 'next/navigation';
import { getDictionary, localeFromPath, type Locale, type Dictionary } from './index';

/** Current language from the URL (/hi/... = Hindi), for client components in the shared layout. */
export function useLocale(): { locale: Locale; t: Dictionary; pathname: string } {
  const pathname = usePathname() || '/';
  const locale = localeFromPath(pathname);
  return { locale, t: getDictionary(locale), pathname };
}
