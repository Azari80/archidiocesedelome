-- Appliquer séparément après validation. Aucun accès anonyme, aucun privilège élevé.
BEGIN;
CREATE OR REPLACE FUNCTION public.initialiser_paroisses_2025(lot jsonb)
RETURNS jsonb LANGUAGE plpgsql SECURITY INVOKER SET search_path = '' AS $$
DECLARE
  d jsonb; p jsonb; did uuid; pid uuid;
  nd integer := 0; np integer := 0; nc integer := 0;
BEGIN
  IF auth.uid() IS NULL OR private.has_role(auth.uid(), 'admin') IS NOT TRUE THEN
    RAISE EXCEPTION 'Réservé aux administrateurs' USING ERRCODE='42501';
  END IF;
  LOCK TABLE public.doyennes, public.paroisses, public.paroisse_clergy
    IN SHARE ROW EXCLUSIVE MODE NOWAIT;
  IF EXISTS (SELECT FROM public.doyennes) OR EXISTS (SELECT FROM public.paroisses)
      OR EXISTS (SELECT FROM public.paroisse_clergy) THEN
    RAISE EXCEPTION 'Annuaire déjà initialisé' USING ERRCODE='P0001';
  END IF;
  IF jsonb_array_length(lot) IS DISTINCT FROM 13 THEN RAISE EXCEPTION 'Lot incomplet'; END IF;
  FOR d IN SELECT * FROM jsonb_array_elements(lot) LOOP
    nd := nd + 1;
    INSERT INTO public.doyennes(slug,name,description,display_order)
      VALUES(d->>'id',d->>'nom',d->>'description',nd) RETURNING id INTO did;
    FOR p IN SELECT * FROM jsonb_array_elements(d->'paroisses') LOOP
      INSERT INTO public.paroisses(slug,name,type,doyenne_id,patron,address,status)
        VALUES(p->>'id',p->>'nom',coalesce(p->>'type','paroisse'),did,p->>'patron',p->>'adresse','published')
        RETURNING id INTO pid;
      np := np + 1;
      INSERT INTO public.paroisse_clergy(paroisse_id,full_name,role,display_order)
        VALUES(pid,p->>'cure','cure',0);
      INSERT INTO public.paroisse_clergy(paroisse_id,full_name,role,display_order)
        SELECT pid,nom,'vicaire',ordre::integer FROM jsonb_array_elements_text(p->'vicaires') WITH ORDINALITY AS v(nom,ordre);
      nc := nc + 1 + coalesce(jsonb_array_length(p->'vicaires'),0);
    END LOOP;
  END LOOP;
  IF np=0 THEN RAISE EXCEPTION 'Aucune paroisse'; END IF;
  RETURN jsonb_build_object('ok',true,'doyennes',nd,'paroisses',np,'clergy',nc);
END $$;
REVOKE ALL ON FUNCTION public.initialiser_paroisses_2025(jsonb) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.initialiser_paroisses_2025(jsonb) TO authenticated;
COMMIT;
