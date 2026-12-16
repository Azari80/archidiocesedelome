// The relative Lovable OAuth broker is hosted by Lovable, not by Vercel.
// Only the Mission 08 preview may use native Supabase OAuth.
// Keep the existing broker on the official site and all other environments.
const BRANCH = "webgeny/mission-08-final";
const BRANCH_HOST = "archidiocesedelome-git-webgeny-mission-844c8b-azari80s-projects.vercel.app";
const DEPLOYMENT_HOST = /^archidiocesedelome-[a-z0-9]+-azari80s-projects\.vercel\.app$/;

type VercelEnvironment = {
  VITE_VERCEL_ENV?: string;
  VITE_VERCEL_GIT_COMMIT_REF?: string;
  VITE_VERCEL_URL?: string;
};

export function isMission08GooglePreview(
  origin = window.location.origin,
  env: VercelEnvironment = {
    VITE_VERCEL_ENV: import.meta.env.VITE_VERCEL_ENV,
    VITE_VERCEL_GIT_COMMIT_REF: import.meta.env.VITE_VERCEL_GIT_COMMIT_REF,
    VITE_VERCEL_URL: import.meta.env.VITE_VERCEL_URL,
  },
): boolean {
  let url: URL;
  try { url = new URL(origin); } catch { return false; }
  if (url.protocol !== "https:" || url.port || env.VITE_VERCEL_ENV === "production") return false;
  if (env.VITE_VERCEL_GIT_COMMIT_REF && env.VITE_VERCEL_GIT_COMMIT_REF !== BRANCH) return false;
  // Verified branch alias; works even if automatic Vercel build variables are absent.
  if (url.hostname === BRANCH_HOST) return true;
  // Immutable preview URL: require both the build metadata and exact deployment host.
  return env.VITE_VERCEL_ENV === "preview"
    && env.VITE_VERCEL_GIT_COMMIT_REF === BRANCH
    && url.hostname === env.VITE_VERCEL_URL
    && DEPLOYMENT_HOST.test(url.hostname);
}
