import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { Session, User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

type AppRole = "admin" | "editor" | "viewer";

type AuthCtx = {
  session: Session | null;
  user: User | null;
  roles: AppRole[];
  isAdmin: boolean;
  isEditor: boolean;
  loading: boolean;
  rolesError: boolean;
  retryRoles: () => void;
  signOut: () => Promise<void>;
};

const Ctx = createContext<AuthCtx | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [roles, setRoles] = useState<AppRole[]>([]);
  const [loading, setLoading] = useState(true);

  const [rolesError, setRolesError] = useState(false);
  const [retry, setRetry] = useState(0);
  const retryRoles = () => setRetry(n => n + 1);
  useEffect(() => {
    let version = 0;
    let currentId: string | undefined;
    let timer: ReturnType<typeof setTimeout>;
    const { data: sub } = supabase.auth.onAuthStateChange((_event, next) => {
      const request = ++version;
      clearTimeout(timer);
      const id = next?.user?.id;
      setRolesError(false);
      setSession(next);
      setUser(next?.user ?? null);
      if (!id || currentId !== id) {
        setRoles([]);
        setLoading(Boolean(id));
      }
      currentId = id;
      if (!id) return;
      // Éviter les appels imbriqués dans le verrou d’authentification.
      timer = setTimeout(async () => {
        try {
          const { data, error } = await supabase.from("user_roles").select("role").eq("user_id", id);
          if (request === version) { setRoles(error ? [] : (data ?? []).map(row => row.role)); setRolesError(Boolean(error)); }
        } catch {
          if (request === version) { setRoles([]); setRolesError(true); }
        } finally {
          if (request === version) setLoading(false);
        }
      }, 0);
    });
    return () => {
      version++;
      clearTimeout(timer);
      sub.subscription.unsubscribe();
    };
  }, [retry]);

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <Ctx.Provider
      value={{
        session,
        user,
        roles,
        isAdmin: roles.includes("admin"),
        isEditor: roles.includes("admin") || roles.includes("editor"),
        loading,
        rolesError,
        retryRoles,
        signOut,
      }}
    >
      {children}
    </Ctx.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
