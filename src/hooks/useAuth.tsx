import { createContext, useContext, useEffect, useState, useRef, ReactNode } from "react";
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
  const retryRef = useRef<() => void>(() => {});
  const retryRoles = () => retryRef.current();

  useEffect(() => {
    let version = 0;
    let currentId: string | undefined;
    let timer: ReturnType<typeof setTimeout>;
    let disposed = false;

    const checkRoles = (id: string) => {
      const request = ++version;
      clearTimeout(timer);
      // Ne jamais interroger Supabase à l'intérieur du verrou d'authentification.
      timer = setTimeout(async () => {
        try {
          const { data, error } = await supabase.from("user_roles").select("role").eq("user_id", id);
          if (disposed || request !== version) return;
          setRoles(error ? [] : (data ?? []).map(row => row.role));
          setRolesError(Boolean(error));
        } catch {
          if (disposed || request !== version) return;
          setRoles([]);
          setRolesError(true);
        } finally {
          if (!disposed && request === version) setLoading(false);
        }
      }, 0);
    };

    retryRef.current = () => {
      if (disposed || !currentId) return;
      setLoading(true);
      checkRoles(currentId);
    };

    const { data: sub } = supabase.auth.onAuthStateChange((_event, next) => {
      if (disposed) return;
      const id = next?.user?.id;
      setSession(next);
      setUser(next?.user ?? null);
      if (!id || currentId !== id) {
        setRoles([]);
        setRolesError(false);
        setLoading(Boolean(id));
      }
      currentId = id;
      if (id) {
        checkRoles(id);
      } else {
        version++;
        clearTimeout(timer);
      }
    });
    return () => {
      disposed = true;
      version++;
      clearTimeout(timer);
      retryRef.current = () => {};
      sub.subscription.unsubscribe();
    };
  }, []);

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
