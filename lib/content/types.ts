/**
 * Structured content repository types.
 * Designed to scale from ~200 to 1,000+ pages: every page is a typed record with
 * workflow status, ownership (primary keyword / cluster), review metadata and sources.
 * The same shape maps 1:1 to the `content_pages` table in
 * supabase/migrations/20261210000000_content_system_and_lead_attribution.sql,
 * so content can move from TypeScript files to the database without changing routes.
 */

export type ContentStatus =
  | 'draft'
  | 'in-research'
  | 'awaiting-sources'
  | 'awaiting-medical-review'
  | 'awaiting-seo-review'
  | 'approved'
  | 'published'
  | 'needs-update'
  | 'archived';

/** Only these statuses may render in production. */
export const LIVE_STATUSES: ContentStatus[] = ['published'];

export type Language = 'en' | 'hi' | 'hi-Latn';

export type ContentType =
  | 'clinic'
  | 'doctor'
  | 'branch'
  | 'appointment'
  | 'consultation-guide'
  | 'condition'
  | 'symptom-question'
  | 'evidence'
  | 'comparison'
  | 'blog'
  | 'hindi-article'
  | 'hinglish-article'
  | 'video'
  | 'faq'
  | 'preparation-guide'
  | 'policy';

export type Pillar =
  | 'clinic-doctor'
  | 'consultation'
  | 'education-evidence'
  | 'conditions'
  | 'symptoms'
  | 'local'
  | 'hindi-hinglish'
  | 'trust';

export interface Source {
  title: string;
  publisher: string;
  url: string;
  /** Date the source was checked */
  accessed: string;
}

/**
 * Fixed evidence words (see the article standard): strong, some, little or no reliable evidence.
 * 'unrated' means nobody has checked the evidence for that row yet; it never shows as a rating.
 */
export type EvidenceLevel = 'strong' | 'some' | 'little' | 'unrated';

/** One row of the "Treatment options and evidence" table. */
export interface TreatmentOption {
  option: string;
  /** What it is or when it is used, in one short sentence */
  detail?: string;
  evidence: EvidenceLevel;
  /** URL of the source for the evidence rating (must also be in the page's sources) */
  sourceUrl?: string;
}

/** Medical review record shown in the review box. Reviewer and date only when a real review happened. */
export interface ReviewRecord {
  author: string;
  medicalReviewer?: string;
  reviewedOn?: string;
  nextReviewDue?: string;
  /** Last date the facts or sources were checked by the writer (not a medical review) */
  updatedOn?: string;
}

export type Block =
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'callout'; tone: 'info' | 'warning' | 'danger'; title?: string; text: string }
  | { type: 'table'; headers: string[]; rows: string[][] };

export interface Section {
  heading: string;
  blocks: Block[];
}

export interface ContentPage {
  id: string;
  slug: string;
  /** Route prefix: 'guides' (English/Hinglish resources), 'hi' (Hindi), 'policies' */
  route: 'guides' | 'hi' | 'policies';
  language: Language;
  type: ContentType;
  pillar: Pillar;
  status: ContentStatus;
  indexable: boolean;
  title: string;
  h1: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  clusterId: string;
  intent: string;
  funnelStage: string;
  /** Short direct answer shown at the top (AI-search friendly) */
  summary: string;
  sections: Section[];
  faqs?: Array<{ question: string; answer: string }>;
  sources: Source[];
  author: string;
  /** Must be a real reviewer who actually reviewed the page. Empty until review is done. */
  medicalReviewer: string;
  reviewedOn: string;
  publishedOn: string;
  updatedOn: string;
  nextReviewDue: string;
  /** Slugs (with route) of related pages for contextual internal links */
  related: string[];
  /** Equivalent page in another language (for hreflang), e.g. 'hi/homeopathy-kya-hai' */
  translations?: Partial<Record<Language, string>>;
  cta: 'appointment' | 'contact' | 'consultation-guide' | 'none';
}
