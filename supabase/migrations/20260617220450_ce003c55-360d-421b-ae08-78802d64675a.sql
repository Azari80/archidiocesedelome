-- Enable RLS on horaires_messes (mass schedules, intentionally public read)
ALTER TABLE public.horaires_messes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Horaires de messes visibles par tous"
  ON public.horaires_messes FOR SELECT
  USING (true);

CREATE POLICY "Éditeurs gèrent les horaires de messes"
  ON public.horaires_messes FOR ALL
  USING (private.can_edit(auth.uid()))
  WITH CHECK (private.can_edit(auth.uid()));

-- Enable RLS on paroisses_infos_complementaires (staging contact data, editors only)
ALTER TABLE public.paroisses_infos_complementaires ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Éditeurs lisent les infos complémentaires"
  ON public.paroisses_infos_complementaires FOR SELECT
  USING (private.can_edit(auth.uid()));

CREATE POLICY "Éditeurs gèrent les infos complémentaires"
  ON public.paroisses_infos_complementaires FOR ALL
  USING (private.can_edit(auth.uid()))
  WITH CHECK (private.can_edit(auth.uid()));

-- Recreate view with SECURITY INVOKER so it respects the querying user's RLS
ALTER VIEW public.v_paroisses_horaires SET (security_invoker = on);