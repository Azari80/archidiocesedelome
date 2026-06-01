-- Articles: nouveaux champs pour slider, type d'actualité et contenu enrichi
ALTER TABLE public.articles
  ADD COLUMN IF NOT EXISTS show_in_slider boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS slider_order integer NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS article_type text,
  ADD COLUMN IF NOT EXISTS pull_quote text,
  ADD COLUMN IF NOT EXISTS caption text,
  ADD COLUMN IF NOT EXISTS pdf_url text,
  ADD COLUMN IF NOT EXISTS video_url text,
  ADD COLUMN IF NOT EXISTS gallery_urls jsonb NOT NULL DEFAULT '[]'::jsonb;

-- Coin de l'Archevêque : ajout d'un PDF associé pour la page détail
ALTER TABLE public.archbishop_posts
  ADD COLUMN IF NOT EXISTS pdf_url text;

-- Réglages du site : champ texte pour le message pastoral de l'archevêque (mot d'action de grâce)
ALTER TABLE public.site_settings
  ADD COLUMN IF NOT EXISTS text_value text;