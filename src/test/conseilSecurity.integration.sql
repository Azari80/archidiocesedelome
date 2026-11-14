-- Database regression test: every simulated publication and audit write is
-- rolled back by the inner exception block. No test endpoint is installed.
DO $test$
DECLARE n integer; test_user uuid;
BEGIN
  SELECT user_id INTO test_user FROM public.user_roles WHERE role='admin' ORDER BY user_id LIMIT 1;
  IF test_user IS NULL THEN RAISE EXCEPTION 'An authorized administrator is required for this integration test'; END IF;
  BEGIN
    PERFORM set_config('request.jwt.claim.sub','',true);
    UPDATE public.conseil_mandats SET publication_authorized=true,status='published'
      WHERE id='21af307d-259e-5849-8b4e-588a59fa77bb' AND status='draft';
    IF NOT FOUND THEN RAISE EXCEPTION 'Expected draft term'; END IF;
    PERFORM set_config('role','anon',true);
    SELECT count(*) INTO n FROM public.conseil_public_participations;
    IF n<>50 THEN RAISE EXCEPTION 'Anonymous expected 50, got %',n; END IF;
    SELECT count(*) INTO n FROM public.conseil_public_structures;
    IF n<>46 THEN RAISE EXCEPTION 'Anonymous expected 46, got %',n; END IF;
    SELECT count(DISTINCT category_id) INTO n FROM public.conseil_public_participations;
    IF n<>5 THEN RAISE EXCEPTION 'Expected five categories'; END IF;
    BEGIN
      PERFORM notes FROM public.conseil_participations;
      RAISE EXCEPTION 'Anonymous private access allowed';
    EXCEPTION WHEN insufficient_privilege THEN NULL; END;
    BEGIN
      EXECUTE 'SELECT notes FROM public.conseil_public_participations';
      RAISE EXCEPTION 'Public projection exposes notes';
    EXCEPTION WHEN undefined_column THEN NULL; END;
    BEGIN
      EXECUTE 'SELECT notes,source,verification FROM public.conseil_public_structures';
      RAISE EXCEPTION 'Public attachments expose validation';
    EXCEPTION WHEN undefined_column THEN NULL; END;
    PERFORM set_config('role','authenticated',true);
    -- A real authenticated-role session with a UUID having no editorial role.
    PERFORM set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000123',true);
    SELECT count(*) INTO n FROM public.conseil_participations;
    IF n<>0 THEN RAISE EXCEPTION 'Ordinary private memberships exposed'; END IF;
    SELECT count(*) INTO n FROM public.conseil_structures;
    IF n<>0 THEN RAISE EXCEPTION 'Ordinary proposals exposed'; END IF;
    SELECT count(*) INTO n FROM public.conseil_journal;
    IF n<>0 THEN RAISE EXCEPTION 'Ordinary journal exposed'; END IF;
    SELECT count(*) INTO n FROM public.conseil_alias;
    IF n<>0 THEN RAISE EXCEPTION 'Ordinary aliases exposed'; END IF;
    SELECT count(*) INTO n FROM public.conseil_public_participations;
    IF n<>50 THEN RAISE EXCEPTION 'Ordinary public access broken'; END IF;
    PERFORM set_config('request.jwt.claim.sub',test_user::text,true);
    SELECT count(*) INTO n FROM public.conseil_participations;
    IF n<>79 THEN RAISE EXCEPTION 'Admin expected 50+29, got %',n; END IF;
    SELECT count(*) INTO n FROM public.conseil_structures;
    IF n<>73 THEN RAISE EXCEPTION 'Admin expected 46+27, got %',n; END IF;
    PERFORM notes,source FROM public.conseil_participations;
    PERFORM notes,source,verification FROM public.conseil_structures;
    RAISE SQLSTATE 'ZX001' USING MESSAGE='Rollback successful security simulation';
  EXCEPTION WHEN SQLSTATE 'ZX001' THEN NULL;
  END;
  SELECT count(*) INTO n FROM public.conseil_mandats
    WHERE id='21af307d-259e-5849-8b4e-588a59fa77bb' AND status='draft' AND NOT publication_authorized;
  IF n<>1 THEN RAISE EXCEPTION 'Simulation did not restore draft'; END IF;
END
$test$;