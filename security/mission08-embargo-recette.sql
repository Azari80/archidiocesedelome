-- Mission 08 — recette RLS de l'embargo éditorial, HORS migrations automatiques.
-- CIBLE : PostgreSQL jetable et VIDE, créé exclusivement pour ce test.
-- Exemple : psql -X -v ON_ERROR_STOP=1 -d mission08_embargo_test -f security/mission08-embargo-recette.sql
-- NE JAMAIS exécuter contre Lovable Cloud, Supabase de production ou une base existante.
-- Le nom de la base est vérifié, la transaction est annulée à la fin.
-- Identités et données intégralement fictives ; auth.uid()/private.can_edit() simulées.
-- Ce test valide les politiques dans PostgreSQL avec RLS, PAS les fonctions réelles
-- de Supabase, les sessions OAuth, les médias ni l'environnement de production.
\set ON_ERROR_STOP on
BEGIN;

DO $$
BEGIN
  IF current_database() <> 'mission08_embargo_test'
    OR EXISTS (SELECT 1 FROM pg_namespace WHERE nspname IN ('auth', 'private'))
    OR EXISTS (SELECT 1 FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace WHERE n.nspname='public' AND c.relkind IN ('r','p','v','m','f'))
    OR EXISTS (SELECT 1 FROM pg_roles WHERE rolname IN ('mission08_visitor','mission08_authenticated'))
  THEN
    RAISE EXCEPTION 'Refus : utiliser uniquement une nouvelle base PostgreSQL jetable nommée mission08_embargo_test.';
  END IF;
END $$;

CREATE ROLE mission08_visitor NOLOGIN NOSUPERUSER NOBYPASSRLS;
CREATE ROLE mission08_authenticated NOLOGIN NOSUPERUSER NOBYPASSRLS;
CREATE SCHEMA auth;
CREATE SCHEMA private;
CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql STABLE AS $$
  SELECT nullif(current_setting('mission08.test_uid', true), '')::uuid
$$;
CREATE FUNCTION private.can_edit(uid uuid) RETURNS boolean LANGUAGE sql STABLE AS $$
  SELECT coalesce(uid IN ('00000000-0000-0000-0000-000000000002'::uuid,
                         '00000000-0000-0000-0000-000000000003'::uuid), false)
$$;
GRANT USAGE ON SCHEMA public, auth, private TO mission08_visitor, mission08_authenticated;
GRANT EXECUTE ON FUNCTION auth.uid(), private.can_edit(uuid) TO mission08_visitor, mission08_authenticated;

CREATE TABLE public.articles (id integer PRIMARY KEY, status text NOT NULL, published_at timestamptz);
CREATE TABLE public.archbishop_posts (LIKE public.articles INCLUDING ALL);
CREATE TABLE public.nominations (LIKE public.articles INCLUDING ALL);
INSERT INTO public.articles VALUES
  (1,'draft',NULL), (2,'draft',now()-interval '1 day'), (3,'draft',now()+interval '1 day'),
  (4,'published',now()-interval '1 day'), (5,'published',now()),
  (6,'published',now()+interval '1 day'), (7,'published',NULL), (8,'archived',now()-interval '1 day');
INSERT INTO public.archbishop_posts SELECT * FROM public.articles;
INSERT INTO public.nominations SELECT * FROM public.articles;
GRANT SELECT ON public.articles, public.archbishop_posts, public.nominations TO mission08_visitor, mission08_authenticated;
ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.archbishop_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.nominations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Articles publiés visibles par tous" ON public.articles
FOR SELECT USING (status = 'published' OR private.can_edit(auth.uid()));
CREATE POLICY "Coin Archevêque publié visible par tous" ON public.archbishop_posts
FOR SELECT USING (status = 'published' OR private.can_edit(auth.uid()));
CREATE POLICY "Nominations publiées visibles par tous" ON public.nominations
FOR SELECT USING ((status = 'published' AND (published_at IS NULL OR published_at <= now())) OR private.can_edit(auth.uid()));

-- Vérifier que le scénario reproduit bien la fuite initiale (ligne 6).
SET LOCAL ROLE mission08_visitor;
SET LOCAL mission08.test_uid = '';
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM public.articles WHERE id=6)
    OR NOT EXISTS (SELECT 1 FROM public.archbishop_posts WHERE id=6)
    OR EXISTS (SELECT 1 FROM public.nominations WHERE id=6)
  THEN RAISE EXCEPTION 'La situation initiale attendue n’est pas reproduite.';
  END IF;
END $$;
RESET ROLE;

-- Correctif proposé, identique au prédicat utilisé par nominations.
-- Seules ces deux instructions constituent le candidat de migration.
-- Ne pas les appliquer en production avant recette sur clone, sauvegarde et GO.
ALTER POLICY "Articles publiés visibles par tous" ON public.articles
USING ((status = 'published' AND (published_at IS NULL OR published_at <= now())) OR private.can_edit(auth.uid()));
ALTER POLICY "Coin Archevêque publié visible par tous" ON public.archbishop_posts
USING ((status = 'published' AND (published_at IS NULL OR published_at <= now())) OR private.can_edit(auth.uid()));

CREATE FUNCTION public.mission08_assert_visible(expected integer[]) RETURNS void
LANGUAGE plpgsql SECURITY INVOKER AS $$
DECLARE module text; visible integer[];
BEGIN
  FOREACH module IN ARRAY ARRAY['articles','archbishop_posts','nominations']
  LOOP
    EXECUTE format('SELECT array_agg(id ORDER BY id) FROM public.%I', module) INTO visible;
    IF visible IS DISTINCT FROM expected THEN
      RAISE EXCEPTION 'Échec RLS : %, rôle %, attendu %, obtenu %', module, current_user, expected, visible;
    END IF;
  END LOOP;
END $$;
GRANT EXECUTE ON FUNCTION public.mission08_assert_visible(integer[]) TO mission08_visitor, mission08_authenticated;

-- Visiteur anonyme, puis lecteur authentifié sans droit d'édition : aucun brouillon ni embargo.
SET LOCAL ROLE mission08_visitor;
SET LOCAL mission08.test_uid = '';
SELECT public.mission08_assert_visible(ARRAY[4,5,7]);
RESET ROLE;
SET LOCAL ROLE mission08_authenticated;
SET LOCAL mission08.test_uid = '00000000-0000-0000-0000-000000000001';
SELECT public.mission08_assert_visible(ARRAY[4,5,7]);
-- Éditeur et administrateur maintiennent la visibilité éditoriale sur l'ensemble.
SET LOCAL mission08.test_uid = '00000000-0000-0000-0000-000000000002';
SELECT public.mission08_assert_visible(ARRAY[1,2,3,4,5,6,7,8]);
SET LOCAL mission08.test_uid = '00000000-0000-0000-0000-000000000003';
SELECT public.mission08_assert_visible(ARRAY[1,2,3,4,5,6,7,8]);
RESET ROLE;

ROLLBACK;
\echo 'Recette RLS synthétique réussie : 4 profils x 3 modules ; transaction annulée.'
