
GRANT SELECT ON public.paroisses TO anon, authenticated;
GRANT SELECT ON public.doyennes TO anon, authenticated;
GRANT SELECT ON public.paroisse_clergy TO anon, authenticated;
GRANT SELECT ON public.paroisse_horaires TO anon, authenticated;
GRANT SELECT ON public.gallery_photos TO anon, authenticated;
GRANT SELECT ON public.articles TO anon, authenticated;
GRANT SELECT ON public.events TO anon, authenticated;
GRANT SELECT ON public.media TO anon, authenticated;
GRANT SELECT ON public.live_streams TO anon, authenticated;
GRANT SELECT ON public.archbishop_posts TO anon, authenticated;
GRANT SELECT ON public.nominations TO anon, authenticated;
GRANT SELECT ON public.resources TO anon, authenticated;

GRANT INSERT, UPDATE, DELETE ON public.paroisses TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.doyennes TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.paroisse_clergy TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.paroisse_horaires TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.gallery_photos TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.articles TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.events TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.media TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.live_streams TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.archbishop_posts TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.nominations TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.resources TO authenticated;

GRANT ALL ON public.paroisses TO service_role;
GRANT ALL ON public.doyennes TO service_role;
GRANT ALL ON public.paroisse_clergy TO service_role;
GRANT ALL ON public.paroisse_horaires TO service_role;
GRANT ALL ON public.gallery_photos TO service_role;
GRANT ALL ON public.articles TO service_role;
GRANT ALL ON public.events TO service_role;
GRANT ALL ON public.media TO service_role;
GRANT ALL ON public.live_streams TO service_role;
GRANT ALL ON public.archbishop_posts TO service_role;
GRANT ALL ON public.nominations TO service_role;
GRANT ALL ON public.resources TO service_role;
