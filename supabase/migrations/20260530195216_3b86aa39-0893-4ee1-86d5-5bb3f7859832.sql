-- 1. Categories table (administrable filters for Centre Média)
CREATE TABLE public.news_categories (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  slug text NOT NULL UNIQUE,
  display_order integer NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.news_categories TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.news_categories TO authenticated;
GRANT ALL ON public.news_categories TO service_role;

ALTER TABLE public.news_categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Catégories visibles par tous"
ON public.news_categories FOR SELECT USING (true);

CREATE POLICY "Éditeurs créent les catégories"
ON public.news_categories FOR INSERT WITH CHECK (private.can_edit(auth.uid()));

CREATE POLICY "Éditeurs modifient les catégories"
ON public.news_categories FOR UPDATE USING (private.can_edit(auth.uid()));

CREATE POLICY "Admins suppriment les catégories"
ON public.news_categories FOR DELETE USING (private.has_role(auth.uid(), 'admin'::app_role));

CREATE TRIGGER update_news_categories_updated_at
BEFORE UPDATE ON public.news_categories
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Seed categories
INSERT INTO public.news_categories (name, slug, display_order) VALUES
  ('Archevêque', 'archeveque', 10),
  ('Communiqués', 'communiques', 20),
  ('Homélies', 'homelies', 30),
  ('Enseignements', 'enseignements', 40),
  ('Nominations', 'nominations', 50),
  ('Église du Togo', 'eglise-togo', 60),
  ('Église universelle', 'eglise-universelle', 70),
  ('Paroisses', 'paroisses', 80),
  ('Événements', 'evenements', 90),
  ('Jeunesse', 'jeunesse', 100),
  ('Vocations', 'vocations', 110),
  ('Caritas', 'caritas', 120),
  ('Justice et Paix', 'justice-paix', 130),
  ('Archives historiques', 'archives', 140);

-- 2. Articles: featured / pinned fields
ALTER TABLE public.articles
  ADD COLUMN IF NOT EXISTS is_featured boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS is_pinned boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS featured_order integer NOT NULL DEFAULT 0;