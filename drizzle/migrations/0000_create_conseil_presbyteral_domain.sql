CREATE TABLE public.conseil_personnes (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), name text NOT NULL CHECK (btrim(name) <> ''), created_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT, INSERT, UPDATE ON public.conseil_personnes TO authenticated; GRANT SELECT ON public.conseil_personnes TO anon; GRANT ALL ON public.conseil_personnes TO service_role;
ALTER TABLE public.conseil_personnes ENABLE ROW LEVEL SECURITY;
CREATE POLICY council_people_edit ON public.conseil_personnes FOR ALL TO authenticated USING (private.can_edit(auth.uid())) WITH CHECK (private.can_edit(auth.uid()));

CREATE TABLE public.conseil_alias (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), person_id uuid NOT NULL REFERENCES public.conseil_personnes(id) ON DELETE RESTRICT, name text NOT NULL CHECK (btrim(name) <> ''), source text NOT NULL DEFAULT '', confirmed boolean NOT NULL DEFAULT false, UNIQUE(person_id,name));
GRANT SELECT, INSERT, UPDATE ON public.conseil_alias TO authenticated; GRANT ALL ON public.conseil_alias TO service_role;
ALTER TABLE public.conseil_alias ENABLE ROW LEVEL SECURITY;
CREATE POLICY council_alias_edit ON public.conseil_alias FOR ALL TO authenticated USING (private.can_edit(auth.uid())) WITH CHECK (private.can_edit(auth.uid()));

CREATE TABLE public.conseil_mandats (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), title text NOT NULL, decree text, starts_on date, duration_years integer CHECK (duration_years>0), ends_on date, historical boolean NOT NULL DEFAULT false, status text NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','published','archived')), president_name text NOT NULL, resource_id uuid, expected_counts jsonb NOT NULL DEFAULT '{"droit":22,"paroisses":10,"ecoles":6,"oeuvres":6,"designes":6}', publication_authorized boolean NOT NULL DEFAULT false, created_at timestamptz NOT NULL DEFAULT now(), CHECK(NOT historical OR (starts_on IS NULL AND ends_on IS NULL AND duration_years IS NULL)));
GRANT SELECT, INSERT, UPDATE ON public.conseil_mandats TO authenticated; GRANT SELECT ON public.conseil_mandats TO anon; GRANT ALL ON public.conseil_mandats TO service_role;
ALTER TABLE public.conseil_mandats ENABLE ROW LEVEL SECURITY;
CREATE POLICY council_terms_read ON public.conseil_mandats FOR SELECT TO anon,authenticated USING(status='published' OR private.can_edit(auth.uid()));
CREATE POLICY council_terms_insert ON public.conseil_mandats FOR INSERT TO authenticated WITH CHECK(private.can_edit(auth.uid()) AND status='draft' AND NOT publication_authorized);
CREATE POLICY council_terms_update ON public.conseil_mandats FOR UPDATE TO authenticated USING(private.can_edit(auth.uid())) WITH CHECK(private.can_edit(auth.uid()));
CREATE UNIQUE INDEX conseil_one_published ON public.conseil_mandats(status) WHERE status='published';

CREATE TABLE public.conseil_categories (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), code text NOT NULL UNIQUE, label text NOT NULL, official_label text NOT NULL, display_order integer NOT NULL UNIQUE);
GRANT SELECT ON public.conseil_categories TO anon,authenticated; GRANT INSERT,UPDATE ON public.conseil_categories TO authenticated; GRANT ALL ON public.conseil_categories TO service_role;
ALTER TABLE public.conseil_categories ENABLE ROW LEVEL SECURITY;
CREATE POLICY council_categories_read ON public.conseil_categories FOR SELECT TO anon,authenticated USING(true);
CREATE POLICY council_categories_edit ON public.conseil_categories FOR ALL TO authenticated USING(private.can_edit(auth.uid())) WITH CHECK(private.can_edit(auth.uid()));

CREATE TABLE public.conseil_participations (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), person_id uuid NOT NULL REFERENCES public.conseil_personnes(id) ON DELETE RESTRICT, mandate_id uuid NOT NULL REFERENCES public.conseil_mandats(id) ON DELETE RESTRICT, category_id uuid REFERENCES public.conseil_categories(id) ON DELETE RESTRICT, official_number integer NOT NULL CHECK(official_number>0), official_name text NOT NULL, decree_function text, congregation text, status text NOT NULL DEFAULT 'active' CHECK(status IN ('active','ended')), ended_on date, exit_reason text, source text NOT NULL, notes text NOT NULL DEFAULT '', UNIQUE(mandate_id,person_id), UNIQUE(mandate_id,official_number));
GRANT SELECT,INSERT,UPDATE ON public.conseil_participations TO authenticated; GRANT SELECT ON public.conseil_participations TO anon; GRANT ALL ON public.conseil_participations TO service_role;
ALTER TABLE public.conseil_participations ENABLE ROW LEVEL SECURITY;
CREATE POLICY council_members_read ON public.conseil_participations FOR SELECT TO anon,authenticated USING(EXISTS(SELECT 1 FROM public.conseil_mandats m WHERE m.id=mandate_id AND m.status='published') OR private.can_edit(auth.uid()));
CREATE POLICY council_members_edit ON public.conseil_participations FOR ALL TO authenticated USING(private.can_edit(auth.uid())) WITH CHECK(private.can_edit(auth.uid()));
CREATE INDEX conseil_members_person ON public.conseil_participations(person_id);
CREATE INDEX conseil_members_category ON public.conseil_participations(category_id);

CREATE TABLE public.conseil_structures (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), participation_id uuid NOT NULL REFERENCES public.conseil_participations(id) ON DELETE RESTRICT, kind text NOT NULL CHECK(kind IN ('responsabilite','paroisse','ecole','oeuvre','institut','representation')), label text NOT NULL CHECK(btrim(label)<>''), pastoral_role text, doyenne text, parish_reference uuid, doyenne_reference uuid, source text NOT NULL, verification text NOT NULL DEFAULT 'to_verify' CHECK(verification IN ('to_verify','site_recorded','verified')), notes text NOT NULL DEFAULT '', created_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT,INSERT,UPDATE ON public.conseil_structures TO authenticated; GRANT SELECT ON public.conseil_structures TO anon; GRANT ALL ON public.conseil_structures TO service_role;
ALTER TABLE public.conseil_structures ENABLE ROW LEVEL SECURITY;
CREATE POLICY council_structures_read ON public.conseil_structures FOR SELECT TO anon,authenticated USING(private.can_edit(auth.uid()) OR (verification='verified' AND EXISTS(SELECT 1 FROM public.conseil_participations p JOIN public.conseil_mandats m ON m.id=p.mandate_id WHERE p.id=participation_id AND m.status='published')));
CREATE POLICY council_structures_edit ON public.conseil_structures FOR ALL TO authenticated USING(private.can_edit(auth.uid())) WITH CHECK(private.can_edit(auth.uid()));
CREATE INDEX conseil_structures_member ON public.conseil_structures(participation_id);
CREATE POLICY council_people_public ON public.conseil_personnes FOR SELECT TO anon,authenticated USING(EXISTS(SELECT 1 FROM public.conseil_participations p JOIN public.conseil_mandats m ON m.id=p.mandate_id WHERE p.person_id=conseil_personnes.id AND m.status='published'));

CREATE TABLE public.conseil_journal (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), entity text NOT NULL, entity_id uuid NOT NULL, action text NOT NULL, actor_id uuid, old_data jsonb, new_data jsonb, created_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT ON public.conseil_journal TO authenticated; GRANT ALL ON public.conseil_journal TO service_role;
ALTER TABLE public.conseil_journal ENABLE ROW LEVEL SECURITY;
CREATE POLICY council_journal_read ON public.conseil_journal FOR SELECT TO authenticated USING(private.can_edit(auth.uid()));

CREATE FUNCTION public.conseil_audit() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$ BEGIN INSERT INTO public.conseil_journal(entity,entity_id,action,actor_id,old_data,new_data) VALUES(TG_TABLE_NAME,NEW.id,TG_OP,auth.uid(),CASE WHEN TG_OP='UPDATE' THEN to_jsonb(OLD) ELSE NULL END,to_jsonb(NEW)); RETURN NEW; END $$;
REVOKE ALL ON FUNCTION public.conseil_audit() FROM PUBLIC;
CREATE TRIGGER conseil_people_audit AFTER INSERT OR UPDATE ON public.conseil_personnes FOR EACH ROW EXECUTE FUNCTION public.conseil_audit();
CREATE TRIGGER conseil_alias_audit AFTER INSERT OR UPDATE ON public.conseil_alias FOR EACH ROW EXECUTE FUNCTION public.conseil_audit();
CREATE TRIGGER conseil_terms_audit AFTER INSERT OR UPDATE ON public.conseil_mandats FOR EACH ROW EXECUTE FUNCTION public.conseil_audit();
CREATE TRIGGER conseil_categories_audit AFTER INSERT OR UPDATE ON public.conseil_categories FOR EACH ROW EXECUTE FUNCTION public.conseil_audit();
CREATE TRIGGER conseil_members_audit AFTER INSERT OR UPDATE ON public.conseil_participations FOR EACH ROW EXECUTE FUNCTION public.conseil_audit();
CREATE TRIGGER conseil_structures_audit AFTER INSERT OR UPDATE ON public.conseil_structures FOR EACH ROW EXECUTE FUNCTION public.conseil_audit();

CREATE FUNCTION public.conseil_guard_term() RETURNS trigger LANGUAGE plpgsql SET search_path=public AS $$ DECLARE entry record; actual integer; total integer; BEGIN
IF auth.uid() IS NOT NULL THEN
 IF TG_OP='INSERT' AND (NEW.status<>'draft' OR NEW.publication_authorized) THEN RAISE EXCEPTION 'Un nouveau mandat doit être en brouillon sans autorisation de publication'; END IF;
 IF TG_OP='UPDATE' AND NEW.publication_authorized IS DISTINCT FROM OLD.publication_authorized THEN RAISE EXCEPTION 'Autorisation explicite du responsable requise'; END IF;
 IF TG_OP='UPDATE' AND NEW.status IS DISTINCT FROM OLD.status AND NOT private.has_role(auth.uid(),'admin') THEN RAISE EXCEPTION 'Administrateur requis'; END IF;
END IF;
IF NEW.status='published' THEN
 IF NOT NEW.publication_authorized OR NEW.historical OR NEW.starts_on IS NULL OR NEW.duration_years IS NULL OR NEW.resource_id IS NULL THEN RAISE EXCEPTION 'Publication non autorisée ou mandat incomplet'; END IF;
 SELECT count(*) INTO total FROM public.conseil_participations WHERE mandate_id=NEW.id AND status='active';
 IF total<>(SELECT sum(value::integer) FROM jsonb_each_text(NEW.expected_counts)) THEN RAISE EXCEPTION 'Effectif incorrect'; END IF;
 IF EXISTS(SELECT 1 FROM public.conseil_participations WHERE mandate_id=NEW.id AND (status<>'active' OR official_number>total)) THEN RAISE EXCEPTION 'Numérotation ou statut incorrect'; END IF;
 FOR entry IN SELECT key,value::integer AS expected FROM jsonb_each_text(NEW.expected_counts) LOOP
 SELECT count(*) INTO actual FROM public.conseil_participations p JOIN public.conseil_categories c ON c.id=p.category_id WHERE p.mandate_id=NEW.id AND p.status='active' AND c.code=entry.key;
 IF actual<>entry.expected THEN RAISE EXCEPTION 'Répartition incorrecte : %',entry.key; END IF;
 END LOOP;
 IF EXISTS(SELECT 1 FROM public.conseil_participations WHERE mandate_id=NEW.id AND lower(official_name)=lower(NEW.president_name)) THEN RAISE EXCEPTION 'Président distinct des membres'; END IF;
END IF; RETURN NEW; END $$;
REVOKE ALL ON FUNCTION public.conseil_guard_term() FROM PUBLIC;
CREATE TRIGGER conseil_term_guard BEFORE INSERT OR UPDATE ON public.conseil_mandats FOR EACH ROW EXECUTE FUNCTION public.conseil_guard_term();

CREATE FUNCTION public.conseil_guard_member() RETURNS trigger LANGUAGE plpgsql SET search_path=public AS $$ DECLARE m public.conseil_mandats; BEGIN
SELECT * INTO m FROM public.conseil_mandats WHERE id=NEW.mandate_id FOR UPDATE;
IF auth.uid() IS NOT NULL AND m.status<>'draft' THEN RAISE EXCEPTION 'Le mandat doit être remis en brouillon avant modification des participations'; END IF;
IF TG_OP='UPDATE' AND auth.uid() IS NOT NULL AND EXISTS(SELECT 1 FROM public.conseil_mandats WHERE id=OLD.mandate_id AND status<>'draft') THEN RAISE EXCEPTION 'Participation historique protégée'; END IF;
IF NOT m.historical AND (NEW.category_id IS NULL OR NEW.official_number>(SELECT sum(value::integer) FROM jsonb_each_text(m.expected_counts))) THEN RAISE EXCEPTION 'Catégorie ou numéro incorrect'; END IF;
IF lower(NEW.official_name)=lower(m.president_name) THEN RAISE EXCEPTION 'Président distinct des membres'; END IF;
RETURN NEW; END $$;
REVOKE ALL ON FUNCTION public.conseil_guard_member() FROM PUBLIC;
CREATE TRIGGER conseil_member_guard BEFORE INSERT OR UPDATE ON public.conseil_participations FOR EACH ROW EXECUTE FUNCTION public.conseil_guard_member();

CREATE FUNCTION public.conseil_set_status(term_id uuid, next_status text) RETURNS void LANGUAGE plpgsql SECURITY INVOKER SET search_path=public AS $$ BEGIN
IF NOT private.has_role(auth.uid(),'admin') THEN RAISE EXCEPTION 'Administrateur requis'; END IF;
IF next_status NOT IN ('draft','published','archived') THEN RAISE EXCEPTION 'Statut incorrect'; END IF;
PERFORM 1 FROM public.conseil_mandats WHERE id=term_id FOR UPDATE;
UPDATE public.conseil_mandats SET status=next_status WHERE id=term_id;
IF NOT FOUND THEN RAISE EXCEPTION 'Mandat introuvable'; END IF;
END $$;
REVOKE ALL ON FUNCTION public.conseil_set_status(uuid,text) FROM PUBLIC; GRANT EXECUTE ON FUNCTION public.conseil_set_status(uuid,text) TO authenticated;