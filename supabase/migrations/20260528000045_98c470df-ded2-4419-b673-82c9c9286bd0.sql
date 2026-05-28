
CREATE TABLE public.gallery_photos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  album text NOT NULL DEFAULT 'journee-historique',
  title text,
  caption text,
  image_url text NOT NULL,
  display_order integer NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'published',
  uploaded_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.gallery_photos TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.gallery_photos TO authenticated;
GRANT ALL ON public.gallery_photos TO service_role;

ALTER TABLE public.gallery_photos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Photos publiées visibles par tous"
ON public.gallery_photos FOR SELECT
USING ((status = 'published') OR private.can_edit(auth.uid()));

CREATE POLICY "Éditeurs ajoutent des photos"
ON public.gallery_photos FOR INSERT
WITH CHECK (private.can_edit(auth.uid()));

CREATE POLICY "Éditeurs modifient les photos"
ON public.gallery_photos FOR UPDATE
USING (private.can_edit(auth.uid()));

CREATE POLICY "Admins suppriment les photos"
ON public.gallery_photos FOR DELETE
USING (private.has_role(auth.uid(), 'admin'::app_role));

CREATE INDEX idx_gallery_photos_album_order ON public.gallery_photos (album, display_order);

CREATE TRIGGER update_gallery_photos_updated_at
BEFORE UPDATE ON public.gallery_photos
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
