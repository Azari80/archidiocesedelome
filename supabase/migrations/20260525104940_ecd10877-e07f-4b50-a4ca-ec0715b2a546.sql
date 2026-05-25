
-- 1. Restrict profiles SELECT to own profile + admins (emails were exposed via display_name)
DROP POLICY IF EXISTS "Profils visibles par tous" ON public.profiles;

CREATE POLICY "Utilisateur voit son profil"
ON public.profiles
FOR SELECT
TO authenticated
USING (auth.uid() = user_id OR private.has_role(auth.uid(), 'admin'::app_role));

-- 2. Resources: switch policies from public.has_role to private.has_role / private.can_edit
DROP POLICY IF EXISTS "Resources are viewable by everyone" ON public.resources;
DROP POLICY IF EXISTS "Editors can insert resources" ON public.resources;
DROP POLICY IF EXISTS "Editors can update resources" ON public.resources;
DROP POLICY IF EXISTS "Editors can delete resources" ON public.resources;

CREATE POLICY "Ressources publiées visibles par tous"
ON public.resources
FOR SELECT
USING (status = 'published' OR private.can_edit(auth.uid()));

CREATE POLICY "Éditeurs créent les ressources"
ON public.resources
FOR INSERT
WITH CHECK (private.can_edit(auth.uid()));

CREATE POLICY "Éditeurs modifient les ressources"
ON public.resources
FOR UPDATE
USING (private.can_edit(auth.uid()));

CREATE POLICY "Admins suppriment les ressources"
ON public.resources
FOR DELETE
USING (private.has_role(auth.uid(), 'admin'::app_role));

-- 3. Remove the SECURITY DEFINER functions in the public schema (exposed via PostgREST).
--    Equivalents already exist in the private schema and are used everywhere now.
DROP FUNCTION IF EXISTS public.has_role(uuid, app_role);
DROP FUNCTION IF EXISTS public.can_edit(uuid);
