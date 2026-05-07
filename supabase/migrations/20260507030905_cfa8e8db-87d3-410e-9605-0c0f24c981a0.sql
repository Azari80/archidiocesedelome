ALTER TABLE public.events ADD COLUMN IF NOT EXISTS publish_at timestamptz;
CREATE INDEX IF NOT EXISTS idx_events_publish_at ON public.events(publish_at);