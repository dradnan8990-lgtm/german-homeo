import en, { type Dictionary } from './dictionaries/en';
import hi from './dictionaries/hi';
import type { Locale } from './config';

export * from './config';
export type { Dictionary };

const dictionaries: Record<Locale, Dictionary> = { en, hi };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? en;
}
