/*
  Content system + lead attribution  (NOT YET APPLIED — needs owner approval)

  Non-destructive: only ADD COLUMN IF NOT EXISTS / CREATE TABLE IF NOT EXISTS.
  No data is dropped or rewritten. The API routes keep working before and after this runs
  (they retry with the legacy columns if these columns are missing).

  1. leads / consultations: attribution, consent, follow-up status
     Status pipeline separates enquiry -> qualified -> booked -> completed,
     so a click or form is never counted as an appointment.
  2. content_pages: database home for the structured content repository (lib/content/*),
     for scaling beyond ~200 pages. Public can read only published rows.
*/

-- 1. Lead attribution -------------------------------------------------------
ALTER TABLE leads ADD COLUMN IF NOT EXISTS utm_source text DEFAULT '';
ALTER TABLE leads ADD COLUMN IF NOT EXISTS utm_medium text DEFAULT '';
ALTER TABLE leads ADD COLUMN IF NOT EXISTS utm_campaign text DEFAULT '';
ALTER TABLE leads ADD COLUMN IF NOT EXISTS utm_term text DEFAULT '';
ALTER TABLE leads ADD COLUMN IF NOT EXISTS utm_content text DEFAULT '';
ALTER TABLE leads ADD COLUMN IF NOT EXISTS landing_page text DEFAULT '';
ALTER TABLE leads ADD COLUMN IF NOT EXISTS referrer text DEFAULT '';
ALTER TABLE leads ADD COLUMN IF NOT EXISTS consent boolean DEFAULT false;
ALTER TABLE leads ADD COLUMN IF NOT EXISTS consent_at timestamptz;
ALTER TABLE leads ADD COLUMN IF NOT EXISTS preferred_branch text DEFAULT '';
ALTER TABLE leads ADD COLUMN IF NOT EXISTS preferred_language text DEFAULT '';
ALTER TABLE leads ADD COLUMN IF NOT EXISTS status text DEFAULT 'new'
  CHECK (status IN ('new', 'contacted', 'qualified', 'not_qualified', 'appointment_booked', 'appointment_completed', 'no_show', 'closed'));
ALTER TABLE leads ADD COLUMN IF NOT EXISTS follow_up_notes text DEFAULT '';
ALTER TABLE leads ADD COLUMN IF NOT EXISTS updated_at timestamptz DEFAULT now();

ALTER TABLE consultations ADD COLUMN IF NOT EXISTS utm_source text DEFAULT '';
ALTER TABLE consultations ADD COLUMN IF NOT EXISTS utm_medium text DEFAULT '';
ALTER TABLE consultations ADD COLUMN IF NOT EXISTS utm_campaign text DEFAULT '';
ALTER TABLE consultations ADD COLUMN IF NOT EXISTS utm_term text DEFAULT '';
ALTER TABLE consultations ADD COLUMN IF NOT EXISTS utm_content text DEFAULT '';
ALTER TABLE consultations ADD COLUMN IF NOT EXISTS landing_page text DEFAULT '';
ALTER TABLE consultations ADD COLUMN IF NOT EXISTS referrer text DEFAULT '';
ALTER TABLE consultations ADD COLUMN IF NOT EXISTS page_url text DEFAULT '';
ALTER TABLE consultations ADD COLUMN IF NOT EXISTS consent boolean DEFAULT false;
ALTER TABLE consultations ADD COLUMN IF NOT EXISTS consent_at timestamptz;
ALTER TABLE consultations ADD COLUMN IF NOT EXISTS preferred_branch text DEFAULT '';
ALTER TABLE consultations ADD COLUMN IF NOT EXISTS preferred_language text DEFAULT '';
ALTER TABLE consultations ADD COLUMN IF NOT EXISTS follow_up_notes text DEFAULT '';
ALTER TABLE consultations ADD COLUMN IF NOT EXISTS updated_at timestamptz DEFAULT now();

CREATE INDEX IF NOT EXISTS leads_status_idx ON leads (status);
CREATE INDEX IF NOT EXISTS leads_utm_source_idx ON leads (utm_source);

-- 2. Content repository ------------------------------------------------------
CREATE TABLE IF NOT EXISTS content_pages (
  id text PRIMARY KEY,
  route text NOT NULL CHECK (route IN ('guides', 'hi', 'policies', 'conditions', 'locations', 'videos', 'blog')),
  slug text NOT NULL,
  language text NOT NULL DEFAULT 'en' CHECK (language IN ('en', 'hi', 'hi-Latn')),
  content_type text NOT NULL,
  pillar text NOT NULL,
  status text NOT NULL DEFAULT 'draft' CHECK (status IN (
    'draft', 'in-research', 'awaiting-sources', 'awaiting-medical-review', 'awaiting-seo-review',
    'approved', 'published', 'needs-update', 'archived')),
  indexable boolean NOT NULL DEFAULT false,
  title text NOT NULL DEFAULT '',
  h1 text NOT NULL DEFAULT '',
  meta_description text NOT NULL DEFAULT '',
  canonical_url text DEFAULT '',
  primary_keyword text NOT NULL DEFAULT '',
  secondary_keywords text[] DEFAULT '{}',
  cluster_id text NOT NULL DEFAULT '',
  intent text DEFAULT '',
  funnel_stage text DEFAULT '',
  summary text DEFAULT '',
  body jsonb NOT NULL DEFAULT '[]'::jsonb,
  faqs jsonb DEFAULT '[]'::jsonb,
  sources jsonb NOT NULL DEFAULT '[]'::jsonb,
  related text[] DEFAULT '{}',
  translations jsonb DEFAULT '{}'::jsonb,
  cta text DEFAULT 'appointment',
  author text DEFAULT '',
  medical_reviewer text DEFAULT '',
  reviewed_on date,
  published_on date,
  updated_on date DEFAULT now(),
  next_review_due date,
  created_at timestamptz DEFAULT now(),
  UNIQUE (route, slug)
);

ALTER TABLE content_pages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read published content"
  ON content_pages FOR SELECT
  TO anon, authenticated
  USING (status = 'published');

CREATE POLICY "Service role manages content"
  ON content_pages FOR ALL
  TO service_role
  USING (true) WITH CHECK (true);

CREATE INDEX IF NOT EXISTS content_pages_status_idx ON content_pages (status);
CREATE INDEX IF NOT EXISTS content_pages_cluster_idx ON content_pages (cluster_id);
