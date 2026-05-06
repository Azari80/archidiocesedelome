CREATE SCHEMA IF NOT EXISTS private;
REVOKE ALL ON SCHEMA private FROM public, anon, authenticated;
GRANT USAGE ON SCHEMA private TO authenticated;

CREATE OR REPLACE FUNCTION private.has_role(_user_id UUID, _role public.app_role)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public, private
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  )
$$;

CREATE OR REPLACE FUNCTION private.can_edit(_user_id UUID)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public, private
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role IN ('admin', 'editor')
  )
$$;

REVOKE ALL ON FUNCTION private.has_role(UUID, public.app_role) FROM public, anon;
REVOKE ALL ON FUNCTION private.can_edit(UUID) FROM public, anon;
GRANT EXECUTE ON FUNCTION private.has_role(UUID, public.app_role) TO authenticated;
GRANT EXECUTE ON FUNCTION private.can_edit(UUID) TO authenticated;

ALTER POLICY "Admins voient tous les rôles" ON public.user_roles USING (private.has_role(auth.uid(), 'admin'));
ALTER POLICY "Admins gèrent les rôles" ON public.user_roles USING (private.has_role(auth.uid(), 'admin')) WITH CHECK (private.has_role(auth.uid(), 'admin'));

ALTER POLICY "Articles publiés visibles par tous" ON public.articles USING (status = 'published' OR private.can_edit(auth.uid()));
ALTER POLICY "Éditeurs créent des articles" ON public.articles WITH CHECK (private.can_edit(auth.uid()));
ALTER POLICY "Éditeurs modifient les articles" ON public.articles USING (private.can_edit(auth.uid()));
ALTER POLICY "Admins suppriment les articles" ON public.articles USING (private.has_role(auth.uid(), 'admin'));

ALTER POLICY "Événements publiés visibles par tous" ON public.events USING (status = 'published' OR private.can_edit(auth.uid()));
ALTER POLICY "Éditeurs créent des événements" ON public.events WITH CHECK (private.can_edit(auth.uid()));
ALTER POLICY "Éditeurs modifient les événements" ON public.events USING (private.can_edit(auth.uid()));
ALTER POLICY "Admins suppriment les événements" ON public.events USING (private.has_role(auth.uid(), 'admin'));

ALTER POLICY "Médias publiés visibles par tous" ON public.media USING (status = 'published' OR private.can_edit(auth.uid()));
ALTER POLICY "Éditeurs ajoutent des médias" ON public.media WITH CHECK (private.can_edit(auth.uid()));
ALTER POLICY "Éditeurs modifient les médias" ON public.media USING (private.can_edit(auth.uid()));
ALTER POLICY "Admins suppriment les médias" ON public.media USING (private.has_role(auth.uid(), 'admin'));

ALTER POLICY "Diffusions visibles par tous" ON public.live_streams USING (status IN ('upcoming', 'live', 'ended') OR private.can_edit(auth.uid()));
ALTER POLICY "Éditeurs créent des diffusions" ON public.live_streams WITH CHECK (private.can_edit(auth.uid()));
ALTER POLICY "Éditeurs modifient les diffusions" ON public.live_streams USING (private.can_edit(auth.uid()));
ALTER POLICY "Admins suppriment les diffusions" ON public.live_streams USING (private.has_role(auth.uid(), 'admin'));

ALTER POLICY "Éditeurs uploadent" ON storage.objects WITH CHECK (bucket_id = 'archidiocese-media' AND private.can_edit(auth.uid()));
ALTER POLICY "Éditeurs modifient les fichiers" ON storage.objects USING (bucket_id = 'archidiocese-media' AND private.can_edit(auth.uid()));
ALTER POLICY "Admins suppriment les fichiers" ON storage.objects USING (bucket_id = 'archidiocese-media' AND private.has_role(auth.uid(), 'admin'));

ALTER POLICY "Éditeurs créent les doyennés" ON public.doyennes WITH CHECK (private.can_edit(auth.uid()));
ALTER POLICY "Éditeurs modifient les doyennés" ON public.doyennes USING (private.can_edit(auth.uid()));
ALTER POLICY "Admins suppriment les doyennés" ON public.doyennes USING (private.has_role(auth.uid(), 'admin'));

ALTER POLICY "Paroisses publiées visibles par tous" ON public.paroisses USING (status = 'published' OR private.can_edit(auth.uid()));
ALTER POLICY "Éditeurs créent les paroisses" ON public.paroisses WITH CHECK (private.can_edit(auth.uid()));
ALTER POLICY "Éditeurs modifient les paroisses" ON public.paroisses USING (private.can_edit(auth.uid()));
ALTER POLICY "Admins suppriment les paroisses" ON public.paroisses USING (private.has_role(auth.uid(), 'admin'));

ALTER POLICY "Éditeurs créent le clergé" ON public.paroisse_clergy WITH CHECK (private.can_edit(auth.uid()));
ALTER POLICY "Éditeurs modifient le clergé" ON public.paroisse_clergy USING (private.can_edit(auth.uid()));
ALTER POLICY "Admins suppriment le clergé" ON public.paroisse_clergy USING (private.has_role(auth.uid(), 'admin'));

ALTER POLICY "Éditeurs créent les horaires" ON public.paroisse_horaires WITH CHECK (private.can_edit(auth.uid()));
ALTER POLICY "Éditeurs modifient les horaires" ON public.paroisse_horaires USING (private.can_edit(auth.uid()));
ALTER POLICY "Admins suppriment les horaires" ON public.paroisse_horaires USING (private.has_role(auth.uid(), 'admin'));

REVOKE ALL ON FUNCTION public.has_role(UUID, public.app_role) FROM public, anon, authenticated;
REVOKE ALL ON FUNCTION public.can_edit(UUID) FROM public, anon, authenticated;