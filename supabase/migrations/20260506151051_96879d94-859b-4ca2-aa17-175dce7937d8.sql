
-- ===== DOYENNÉS =====
CREATE TABLE public.doyennes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  display_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_doyennes_order ON public.doyennes(display_order);

-- ===== PAROISSES =====
CREATE TABLE public.paroisses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  type TEXT NOT NULL DEFAULT 'paroisse' CHECK (type IN ('paroisse', 'quasi-paroisse', 'communaute', 'mission')),
  doyenne_id UUID REFERENCES public.doyennes(id) ON DELETE SET NULL,
  patron TEXT,
  address TEXT,
  city TEXT,
  phone TEXT,
  email TEXT,
  latitude NUMERIC(10, 7),
  longitude NUMERIC(10, 7),
  google_maps_url TEXT,
  image_url TEXT,
  description TEXT,
  founded_year INT,
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_paroisses_doyenne ON public.paroisses(doyenne_id);
CREATE INDEX idx_paroisses_status ON public.paroisses(status);
CREATE INDEX idx_paroisses_slug ON public.paroisses(slug);

-- ===== CLERGÉ D'UNE PAROISSE =====
CREATE TABLE public.paroisse_clergy (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  paroisse_id UUID NOT NULL REFERENCES public.paroisses(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('cure', 'administrateur', 'vicaire', 'pretre', 'diacre', 'religieux')),
  display_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_paroisse_clergy_paroisse ON public.paroisse_clergy(paroisse_id);

-- ===== HORAIRES (messes, confessions, adoration) =====
CREATE TABLE public.paroisse_horaires (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  paroisse_id UUID NOT NULL REFERENCES public.paroisses(id) ON DELETE CASCADE,
  day_of_week TEXT NOT NULL CHECK (day_of_week IN ('lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche','quotidien')),
  time_start TIME,
  time_end TIME,
  type TEXT NOT NULL DEFAULT 'messe' CHECK (type IN ('messe','confession','adoration','vepres','chapelet','autre')),
  language TEXT,
  notes TEXT,
  display_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_paroisse_horaires_paroisse ON public.paroisse_horaires(paroisse_id);

-- ===== TRIGGERS updated_at =====
CREATE TRIGGER trg_doyennes_updated BEFORE UPDATE ON public.doyennes FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER trg_paroisses_updated BEFORE UPDATE ON public.paroisses FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER trg_paroisse_clergy_updated BEFORE UPDATE ON public.paroisse_clergy FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER trg_paroisse_horaires_updated BEFORE UPDATE ON public.paroisse_horaires FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- ===== RLS =====
ALTER TABLE public.doyennes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.paroisses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.paroisse_clergy ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.paroisse_horaires ENABLE ROW LEVEL SECURITY;

-- Doyennés : lecture publique, écriture éditeurs
CREATE POLICY "Doyennés visibles par tous" ON public.doyennes FOR SELECT USING (true);
CREATE POLICY "Éditeurs créent les doyennés" ON public.doyennes FOR INSERT WITH CHECK (public.can_edit(auth.uid()));
CREATE POLICY "Éditeurs modifient les doyennés" ON public.doyennes FOR UPDATE USING (public.can_edit(auth.uid()));
CREATE POLICY "Admins suppriment les doyennés" ON public.doyennes FOR DELETE USING (public.has_role(auth.uid(), 'admin'));

-- Paroisses
CREATE POLICY "Paroisses publiées visibles par tous" ON public.paroisses FOR SELECT USING (status = 'published' OR public.can_edit(auth.uid()));
CREATE POLICY "Éditeurs créent les paroisses" ON public.paroisses FOR INSERT WITH CHECK (public.can_edit(auth.uid()));
CREATE POLICY "Éditeurs modifient les paroisses" ON public.paroisses FOR UPDATE USING (public.can_edit(auth.uid()));
CREATE POLICY "Admins suppriment les paroisses" ON public.paroisses FOR DELETE USING (public.has_role(auth.uid(), 'admin'));

-- Clergé
CREATE POLICY "Clergé visible par tous" ON public.paroisse_clergy FOR SELECT USING (true);
CREATE POLICY "Éditeurs créent le clergé" ON public.paroisse_clergy FOR INSERT WITH CHECK (public.can_edit(auth.uid()));
CREATE POLICY "Éditeurs modifient le clergé" ON public.paroisse_clergy FOR UPDATE USING (public.can_edit(auth.uid()));
CREATE POLICY "Admins suppriment le clergé" ON public.paroisse_clergy FOR DELETE USING (public.has_role(auth.uid(), 'admin'));

-- Horaires
CREATE POLICY "Horaires visibles par tous" ON public.paroisse_horaires FOR SELECT USING (true);
CREATE POLICY "Éditeurs créent les horaires" ON public.paroisse_horaires FOR INSERT WITH CHECK (public.can_edit(auth.uid()));
CREATE POLICY "Éditeurs modifient les horaires" ON public.paroisse_horaires FOR UPDATE USING (public.can_edit(auth.uid()));
CREATE POLICY "Admins suppriment les horaires" ON public.paroisse_horaires FOR DELETE USING (public.has_role(auth.uid(), 'admin'));
