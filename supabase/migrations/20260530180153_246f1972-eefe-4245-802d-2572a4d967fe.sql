CREATE TABLE public.site_settings (
  key text PRIMARY KEY,
  bool_value boolean NOT NULL DEFAULT false,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

GRANT SELECT ON public.site_settings TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.site_settings TO authenticated;
GRANT ALL ON public.site_settings TO service_role;

ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Paramètres visibles par tous"
ON public.site_settings FOR SELECT
TO public
USING (true);

CREATE POLICY "Éditeurs créent les paramètres"
ON public.site_settings FOR INSERT
TO public
WITH CHECK (private.can_edit(auth.uid()));

CREATE POLICY "Éditeurs modifient les paramètres"
ON public.site_settings FOR UPDATE
TO public
USING (private.can_edit(auth.uid()));

CREATE POLICY "Admins suppriment les paramètres"
ON public.site_settings FOR DELETE
TO public
USING (private.has_role(auth.uid(), 'admin'::app_role));

INSERT INTO public.site_settings (key, bool_value) VALUES ('photos_published', false);