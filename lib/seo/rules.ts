/**
 * Editorial length rules for SEO titles and meta descriptions.
 * These are targets for writers, not Google limits: Google cuts snippets by pixel
 * width and may rewrite them. Change the numbers here; the QA script
 * (scripts/seo-metadata-qa.mjs) reads the same values from rules.json.
 */
import rules from './rules.json';

export const SEO_RULES = rules as {
  title: { min: number; max: number; targetMin: number; targetMax: number; maxPixels: number };
  description: { min: number; max: number; targetMin: number; targetMax: number; maxPixels: number };
  /** Words that must not appear in any title or description (cure / ranking claims) */
  bannedPhrases: string[];
};
