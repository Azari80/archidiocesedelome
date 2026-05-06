
CREATE UNIQUE INDEX IF NOT EXISTS doyennes_slug_unique ON public.doyennes(slug);
CREATE UNIQUE INDEX IF NOT EXISTS paroisses_slug_unique ON public.paroisses(slug);
CREATE UNIQUE INDEX IF NOT EXISTS articles_slug_unique ON public.articles(slug);

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

DROP TRIGGER IF EXISTS articles_updated_at ON public.articles;
CREATE TRIGGER articles_updated_at BEFORE UPDATE ON public.articles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS events_updated_at ON public.events;
CREATE TRIGGER events_updated_at BEFORE UPDATE ON public.events
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS media_updated_at ON public.media;
CREATE TRIGGER media_updated_at BEFORE UPDATE ON public.media
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS live_streams_updated_at ON public.live_streams;
CREATE TRIGGER live_streams_updated_at BEFORE UPDATE ON public.live_streams
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS paroisses_updated_at ON public.paroisses;
CREATE TRIGGER paroisses_updated_at BEFORE UPDATE ON public.paroisses
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS doyennes_updated_at ON public.doyennes;
CREATE TRIGGER doyennes_updated_at BEFORE UPDATE ON public.doyennes
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS profiles_updated_at ON public.profiles;
CREATE TRIGGER profiles_updated_at BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
