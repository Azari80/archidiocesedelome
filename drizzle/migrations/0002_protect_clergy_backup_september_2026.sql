ALTER TABLE public.paroisse_clergy_backup_2026_09_27 ENABLE ROW LEVEL SECURITY;
REVOKE ALL PRIVILEGES ON TABLE public.paroisse_clergy_backup_2026_09_27 FROM anon, authenticated;
GRANT ALL PRIVILEGES ON TABLE public.paroisse_clergy_backup_2026_09_27 TO service_role;
COMMENT ON TABLE public.paroisse_clergy_backup_2026_09_27 IS 'Historical parish clergy backup. No application client access; RLS default-deny with privileged maintenance access only.';