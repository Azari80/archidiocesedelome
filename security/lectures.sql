-- Proposition uniquement. Vérifier les politiques actives avant toute application.
-- La visibilité du parent dépend de la politique SELECT de public.paroisses.
BEGIN;
ALTER POLICY "Clergé visible par tous" ON public.paroisse_clergy
  USING (EXISTS (SELECT 1 FROM public.paroisses p WHERE p.id = paroisse_clergy.paroisse_id));
ALTER POLICY "Horaires visibles par tous" ON public.paroisse_horaires
  USING (EXISTS (SELECT 1 FROM public.paroisses p WHERE p.id = paroisse_horaires.paroisse_id));
-- Conserver les liens directs publics. Limiter la navigation dans le stockage aux éditeurs.
ALTER POLICY "Médias publics en lecture par fichier" ON storage.objects
  TO authenticated USING (bucket_id = 'archidiocese-media' AND private.can_edit(auth.uid()));
COMMIT;
