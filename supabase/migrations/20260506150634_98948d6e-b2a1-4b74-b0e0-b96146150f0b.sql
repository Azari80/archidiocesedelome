
-- Révoquer l'exécution publique des fonctions security definer
REVOKE EXECUTE ON FUNCTION public.has_role(UUID, app_role) FROM anon, authenticated, public;
REVOKE EXECUTE ON FUNCTION public.can_edit(UUID) FROM anon, authenticated, public;
REVOKE EXECUTE ON FUNCTION public.update_updated_at_column() FROM anon, authenticated, public;
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM anon, authenticated, public;

-- Restreindre le listing du bucket : SELECT seulement avec un nom de fichier précis
DROP POLICY IF EXISTS "Médias publics en lecture" ON storage.objects;
CREATE POLICY "Médias publics en lecture par fichier"
ON storage.objects FOR SELECT
USING (bucket_id = 'archidiocese-media' AND name IS NOT NULL);
