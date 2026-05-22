CREATE TABLE public.nominations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  year INTEGER NOT NULL,
  decree_number TEXT,
  title TEXT NOT NULL,
  excerpt TEXT,
  content TEXT,
  cover_image_url TEXT,
  pdf_url TEXT,
  category TEXT,
  status TEXT NOT NULL DEFAULT 'draft',
  published_at TIMESTAMPTZ,
  author_id UUID,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.nominations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Nominations publiées visibles par tous"
ON public.nominations FOR SELECT
USING ((status = 'published' AND (published_at IS NULL OR published_at <= now())) OR private.can_edit(auth.uid()));

CREATE POLICY "Éditeurs créent les nominations"
ON public.nominations FOR INSERT
WITH CHECK (private.can_edit(auth.uid()));

CREATE POLICY "Éditeurs modifient les nominations"
ON public.nominations FOR UPDATE
USING (private.can_edit(auth.uid()));

CREATE POLICY "Admins suppriment les nominations"
ON public.nominations FOR DELETE
USING (private.has_role(auth.uid(), 'admin'::app_role));

CREATE TRIGGER update_nominations_updated_at
BEFORE UPDATE ON public.nominations
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE INDEX idx_nominations_year ON public.nominations(year DESC);
CREATE INDEX idx_nominations_status_pub ON public.nominations(status, published_at DESC);