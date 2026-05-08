CREATE TABLE public.archbishop_posts (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  category TEXT NOT NULL CHECK (category IN ('agenda','catecheses','homelies','decrets','publications','messages')),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  excerpt TEXT,
  content TEXT,
  cover_image_url TEXT,
  display_date TIMESTAMP WITH TIME ZONE,
  status TEXT NOT NULL DEFAULT 'draft',
  published_at TIMESTAMP WITH TIME ZONE,
  author_id UUID,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.archbishop_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Coin Archevêque publié visible par tous"
  ON public.archbishop_posts FOR SELECT
  USING ((status = 'published') OR private.can_edit(auth.uid()));

CREATE POLICY "Éditeurs créent posts archevêque"
  ON public.archbishop_posts FOR INSERT
  WITH CHECK (private.can_edit(auth.uid()));

CREATE POLICY "Éditeurs modifient posts archevêque"
  ON public.archbishop_posts FOR UPDATE
  USING (private.can_edit(auth.uid()));

CREATE POLICY "Admins suppriment posts archevêque"
  ON public.archbishop_posts FOR DELETE
  USING (private.has_role(auth.uid(), 'admin'::app_role));

CREATE TRIGGER update_archbishop_posts_updated_at
  BEFORE UPDATE ON public.archbishop_posts
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE INDEX idx_archbishop_posts_category ON public.archbishop_posts(category);
CREATE INDEX idx_archbishop_posts_published_at ON public.archbishop_posts(published_at DESC);