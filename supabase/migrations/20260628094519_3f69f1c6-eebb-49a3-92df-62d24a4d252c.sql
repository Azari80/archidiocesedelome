-- Restrict the parish complementary info staging table (personal contacts collected via WhatsApp) to admins only
DROP POLICY IF EXISTS "Éditeurs gèrent les infos complémentaires" ON public.paroisses_infos_complementaires;
DROP POLICY IF EXISTS "Éditeurs lisent les infos complémentaires" ON public.paroisses_infos_complementaires;

CREATE POLICY "Admins lisent les infos complémentaires"
ON public.paroisses_infos_complementaires
FOR SELECT
TO authenticated
USING (private.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins gèrent les infos complémentaires"
ON public.paroisses_infos_complementaires
FOR ALL
TO authenticated
USING (private.has_role(auth.uid(), 'admin'))
WITH CHECK (private.has_role(auth.uid(), 'admin'));