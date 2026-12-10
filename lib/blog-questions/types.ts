/**
 * Question-led blog posts. Each one answers a question people really type into Google:
 * `query` is the exact Google autocomplete suggestion (India, collected 2026-12-10,
 * see seo/BLOG_QUESTIONS_100.csv). Search volumes are Not verified.
 *
 * Every post is a DRAFT awaiting review by a registered doctor (and, where `legal` is set,
 * a legal check against the Drugs and Magic Remedies Act 1954). Drafts render only in
 * preview (dev or CONTENT_PREVIEW=1) and are always noindex.
 */
export interface QuestionPost {
  slug: string;
  title: string;
  /** Exact Google autocomplete query this post answers */
  query: string;
  category: string;
  /** Disease page slugs for internal links */
  related: string[];
  excerpt: string;
  /** Markdown: '## ' headings, '- ' bullets, plain paragraphs */
  body: string;
  lang?: 'en' | 'hi';
  /** Reason a legal reviewer must check this post before publishing */
  legal?: string;
}

export const DMR = 'Topic is in or near the Drugs and Magic Remedies Act 1954 schedule: no treatment claims; legal review before publishing.';
