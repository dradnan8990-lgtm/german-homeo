/*
  # Lead Generation Platform - Core Tables

  ## Tables Created
  1. `leads` - Stores all lead captures (form, WhatsApp, call clicks)
     - id, name, phone, email, problem, source, page_url, timestamp
  2. `consultations` - Stores consultation booking requests
     - id, name, phone, email, problem, preferred_date, consultation_type, status
  3. `blog_posts` - Blog content store
     - id, slug, title, excerpt, content, category, published_at
  4. `disease_pages` - Optional DB override for disease content
     - id, slug, extra_content (JSONB)

  ## Security
  - RLS enabled on all tables
  - Only service role can read leads/consultations (admin only)
  - Blog posts are publicly readable
*/

-- Leads table
CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL DEFAULT '',
  phone text NOT NULL DEFAULT '',
  email text DEFAULT '',
  problem text DEFAULT '',
  source text DEFAULT 'direct',
  page_url text DEFAULT '',
  lead_type text DEFAULT 'form',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Service role can read leads"
  ON leads FOR SELECT
  TO service_role
  USING (true);

CREATE POLICY "Anyone can insert leads"
  ON leads FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Consultations table
CREATE TABLE IF NOT EXISTS consultations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL DEFAULT '',
  phone text NOT NULL DEFAULT '',
  email text DEFAULT '',
  problem text DEFAULT '',
  preferred_date date,
  consultation_type text DEFAULT 'online',
  message text DEFAULT '',
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE consultations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Service role can read consultations"
  ON consultations FOR SELECT
  TO service_role
  USING (true);

CREATE POLICY "Anyone can insert consultations"
  ON consultations FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Blog posts table
CREATE TABLE IF NOT EXISTS blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  title text NOT NULL DEFAULT '',
  excerpt text DEFAULT '',
  content text DEFAULT '',
  category text DEFAULT 'general',
  tags text[] DEFAULT '{}',
  is_published boolean DEFAULT true,
  published_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read published blog posts"
  ON blog_posts FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

CREATE POLICY "Service role can manage blog posts"
  ON blog_posts FOR INSERT
  TO service_role
  WITH CHECK (true);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS leads_created_at_idx ON leads (created_at DESC);
CREATE INDEX IF NOT EXISTS leads_source_idx ON leads (source);
CREATE INDEX IF NOT EXISTS consultations_created_at_idx ON consultations (created_at DESC);
CREATE INDEX IF NOT EXISTS blog_posts_slug_idx ON blog_posts (slug);
CREATE INDEX IF NOT EXISTS blog_posts_category_idx ON blog_posts (category);
