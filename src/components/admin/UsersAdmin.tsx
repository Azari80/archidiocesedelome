import { useEffect, useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { AdminSection } from "./AdminSection";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Shield, ShieldOff, Pencil } from "lucide-react";

type Row = { user_id: string; display_name: string | null; roles: string[] };

export const UsersAdmin = () => {
  const { toast } = useToast();
  const { user, isAdmin } = useAuth();
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [saving, setSaving] = useState(false);
  const pending = useRef(false);

  const load = async () => {
    setLoading(true);
    setLoadError(false);
    try {
      const [{ data: profiles, error: profileError }, { data: roles, error: roleError }] = await Promise.all([
        supabase.from("profiles").select("user_id, display_name"),
        supabase.from("user_roles").select("user_id, role"),
      ]);
      if (profileError || roleError) throw profileError || roleError;
      const map = new Map<string, Row>();
      (profiles ?? []).forEach((p) => map.set(p.user_id, { user_id: p.user_id, display_name: p.display_name, roles: [] }));
      (roles ?? []).forEach((r) => {
        const row = map.get(r.user_id) ?? { user_id: r.user_id, display_name: null, roles: [] };
        row.roles.push(r.role);
        map.set(r.user_id, row);
      });
      setRows([...map.values()]);
    } catch {
      setRows([]);
      setLoadError(true);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => { load(); }, []);

  const setRole = async (user_id: string, role: "admin" | "editor" | "viewer", add: boolean) => {
    if (!isAdmin || pending.current || loading || loadError) return;
    if (!add && role === "admin" && user_id === user?.id) {
      toast({ title: "Votre rôle administrateur est protégé", description: "Demandez à un autre administrateur habilité si ce changement est nécessaire.", variant: "destructive" });
      return;
    }
    if (!confirm(`${add ? "Attribuer" : "Retirer"} le rôle « ${role} » à ce compte ?`)) return;
    pending.current = true;
    setSaving(true);
    try {
      const { error } = add
        ? await supabase.from("user_roles").insert({ user_id, role }).select("user_id").single()
        : await supabase.from("user_roles").delete().eq("user_id", user_id).eq("role", role).select("user_id").single();
      if (error) throw error;
      toast({ title: "Rôle mis à jour" });
      await load();
    } catch {
      toast({ title: "Modification impossible", description: "Les droits n’ont pas pu être confirmés. Actualisez la liste avant de réessayer.", variant: "destructive" });
      await load();
    } finally {
      pending.current = false;
      setSaving(false);
    }
  };

  return (
    <AdminSection title="Utilisateurs" description="Gérez les rôles d'accès à l'administration" loading={loading}>
      {loadError ? (
        <div role="alert" className="space-y-3 py-4">
          <p>Impossible de vérifier la liste des comptes et des rôles. La modification des permissions est désactivée.</p>
          <Button variant="outline" onClick={load}>Réessayer</Button>
        </div>
      ) : rows.length === 0 ? <p className="text-sm text-muted-foreground text-center py-6">Aucun utilisateur.</p> : (
        <div className="divide-y divide-border">
          {rows.map((r) => (
            <div key={r.user_id} className="py-3 flex items-center justify-between gap-4 flex-wrap">
              <div className="min-w-0">
                <p className="font-medium">{r.display_name || "Sans nom"}</p>
                <p className="text-xs text-muted-foreground font-mono">{r.user_id.slice(0, 8)}...</p>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                {r.roles.map((role) => <Badge key={role}>{role}</Badge>)}
                {!r.roles.includes("admin") ? (
                  <Button size="sm" variant="outline" disabled={saving} onClick={() => setRole(r.user_id, "admin", true)}><Shield className="w-3 h-3 mr-1" /> Admin</Button>
                ) : (
                  <Button size="sm" variant="outline" disabled={saving || r.user_id === user?.id} title={r.user_id === user?.id ? "Votre propre rôle administrateur est protégé" : undefined} onClick={() => setRole(r.user_id, "admin", false)}><ShieldOff className="w-3 h-3 mr-1" /> Retirer admin</Button>
                )}
                {!r.roles.includes("editor") ? (
                  <Button size="sm" variant="outline" disabled={saving} onClick={() => setRole(r.user_id, "editor", true)}><Pencil className="w-3 h-3 mr-1" /> Éditeur</Button>
                ) : (
                  <Button size="sm" variant="outline" disabled={saving} onClick={() => setRole(r.user_id, "editor", false)}>Retirer éditeur</Button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
      <p className="text-xs text-muted-foreground mt-4">
        Les changements de rôles ne modifient ni les identifiants ni les mots de passe. Votre propre rôle administrateur ne peut pas être retiré depuis cet écran.
      </p>
    </AdminSection>
  );
};
