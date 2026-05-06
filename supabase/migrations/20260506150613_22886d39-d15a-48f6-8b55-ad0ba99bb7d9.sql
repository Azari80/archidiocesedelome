
-- Enum pour les rôles
CREATE TYPE public.app_role AS ENUM ('admin', 'editor', 'viewer');

-- Table des profils
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Table des rôles (séparée pour éviter privilege escalation)
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role app_role NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);

-- Fonction security definer pour vérifier les rôles
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  )
$$;

-- Fonction utilitaire : peut éditer (admin OU editor)
CREATE OR REPLACE FUNCTION public.can_edit(_user_id UUID)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role IN ('admin', 'editor')
  )
$$;

-- Fonction trigger pour updated_at
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- Trigger : créer un profil automatiquement à l'inscription
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (user_id, display_name)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'display_name', NEW.email));
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ===== TABLE ARTICLES (Actualités) =====
CREATE TABLE public.articles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  excerpt TEXT,
  content TEXT NOT NULL,
  cover_image_url TEXT,
  category TEXT,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  published_at TIMESTAMPTZ,
  author_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_articles_status_published ON public.articles(status, published_at DESC);
CREATE INDEX idx_articles_slug ON public.articles(slug);

-- ===== TABLE EVENTS (Agenda) =====
CREATE TABLE public.events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  location TEXT,
  start_date TIMESTAMPTZ NOT NULL,
  end_date TIMESTAMPTZ,
  event_type TEXT,
  image_url TEXT,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'cancelled')),
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_events_start_date ON public.events(start_date);
CREATE INDEX idx_events_status ON public.events(status);

-- ===== TABLE MEDIA =====
CREATE TABLE public.media (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  media_type TEXT NOT NULL CHECK (media_type IN ('photo', 'video', 'document', 'audio')),
  url TEXT NOT NULL,
  thumbnail_url TEXT,
  category TEXT,
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
  uploaded_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_media_type ON public.media(media_type);
CREATE INDEX idx_media_status ON public.media(status);

-- ===== TABLE LIVE STREAMS (YouTube) =====
CREATE TABLE public.live_streams (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  youtube_url TEXT NOT NULL,
  youtube_video_id TEXT,
  scheduled_at TIMESTAMPTZ NOT NULL,
  ended_at TIMESTAMPTZ,
  status TEXT NOT NULL DEFAULT 'upcoming' CHECK (status IN ('upcoming', 'live', 'ended', 'cancelled')),
  thumbnail_url TEXT,
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_live_streams_status ON public.live_streams(status);
CREATE INDEX idx_live_streams_scheduled ON public.live_streams(scheduled_at DESC);

-- ===== TRIGGERS updated_at =====
CREATE TRIGGER trg_profiles_updated BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER trg_articles_updated BEFORE UPDATE ON public.articles FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER trg_events_updated BEFORE UPDATE ON public.events FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER trg_media_updated BEFORE UPDATE ON public.media FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER trg_live_streams_updated BEFORE UPDATE ON public.live_streams FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- ===== ROW LEVEL SECURITY =====
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.live_streams ENABLE ROW LEVEL SECURITY;

-- Profils
CREATE POLICY "Profils visibles par tous" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Utilisateur peut modifier son profil" ON public.profiles FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Utilisateur peut créer son profil" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = user_id);

-- User roles : seuls les admins gèrent
CREATE POLICY "Admins voient tous les rôles" ON public.user_roles FOR SELECT USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Utilisateur voit ses propres rôles" ON public.user_roles FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Admins gèrent les rôles" ON public.user_roles FOR ALL USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Articles
CREATE POLICY "Articles publiés visibles par tous" ON public.articles FOR SELECT USING (status = 'published' OR public.can_edit(auth.uid()));
CREATE POLICY "Éditeurs créent des articles" ON public.articles FOR INSERT WITH CHECK (public.can_edit(auth.uid()));
CREATE POLICY "Éditeurs modifient les articles" ON public.articles FOR UPDATE USING (public.can_edit(auth.uid()));
CREATE POLICY "Admins suppriment les articles" ON public.articles FOR DELETE USING (public.has_role(auth.uid(), 'admin'));

-- Events
CREATE POLICY "Événements publiés visibles par tous" ON public.events FOR SELECT USING (status = 'published' OR public.can_edit(auth.uid()));
CREATE POLICY "Éditeurs créent des événements" ON public.events FOR INSERT WITH CHECK (public.can_edit(auth.uid()));
CREATE POLICY "Éditeurs modifient les événements" ON public.events FOR UPDATE USING (public.can_edit(auth.uid()));
CREATE POLICY "Admins suppriment les événements" ON public.events FOR DELETE USING (public.has_role(auth.uid(), 'admin'));

-- Media
CREATE POLICY "Médias publiés visibles par tous" ON public.media FOR SELECT USING (status = 'published' OR public.can_edit(auth.uid()));
CREATE POLICY "Éditeurs ajoutent des médias" ON public.media FOR INSERT WITH CHECK (public.can_edit(auth.uid()));
CREATE POLICY "Éditeurs modifient les médias" ON public.media FOR UPDATE USING (public.can_edit(auth.uid()));
CREATE POLICY "Admins suppriment les médias" ON public.media FOR DELETE USING (public.has_role(auth.uid(), 'admin'));

-- Live streams
CREATE POLICY "Diffusions visibles par tous" ON public.live_streams FOR SELECT USING (status IN ('upcoming', 'live', 'ended') OR public.can_edit(auth.uid()));
CREATE POLICY "Éditeurs créent des diffusions" ON public.live_streams FOR INSERT WITH CHECK (public.can_edit(auth.uid()));
CREATE POLICY "Éditeurs modifient les diffusions" ON public.live_streams FOR UPDATE USING (public.can_edit(auth.uid()));
CREATE POLICY "Admins suppriment les diffusions" ON public.live_streams FOR DELETE USING (public.has_role(auth.uid(), 'admin'));

-- Storage bucket pour les médias de l'archidiocèse
INSERT INTO storage.buckets (id, name, public) VALUES ('archidiocese-media', 'archidiocese-media', true);

CREATE POLICY "Médias publics en lecture" ON storage.objects FOR SELECT USING (bucket_id = 'archidiocese-media');
CREATE POLICY "Éditeurs uploadent" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'archidiocese-media' AND public.can_edit(auth.uid()));
CREATE POLICY "Éditeurs modifient les fichiers" ON storage.objects FOR UPDATE USING (bucket_id = 'archidiocese-media' AND public.can_edit(auth.uid()));
CREATE POLICY "Admins suppriment les fichiers" ON storage.objects FOR DELETE USING (bucket_id = 'archidiocese-media' AND public.has_role(auth.uid(), 'admin'));
