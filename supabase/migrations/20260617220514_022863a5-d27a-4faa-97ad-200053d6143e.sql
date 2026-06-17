GRANT SELECT ON public.horaires_messes TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.horaires_messes TO authenticated;
GRANT ALL ON public.horaires_messes TO service_role;

GRANT SELECT, INSERT, UPDATE, DELETE ON public.paroisses_infos_complementaires TO authenticated;
GRANT ALL ON public.paroisses_infos_complementaires TO service_role;