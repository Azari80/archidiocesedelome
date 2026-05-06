import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { AdminSection } from "./AdminSection";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Shield, ShieldOff, Pencil } from "lucide-react";

type Row = { user_id: string; display_name: string | null; roles: string[] };

export const UsersAdmin = () => {
  const { toast } = useToast();
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const [{ data: profiles }, { data: roles }] = await Promise.all([
      supabase.from("profiles").select("user_id, display_name"),
      supabase.from("user_roles").select("user_id, role"),
    ]);
    const map = new Map<string, Row>();
    (profiles ?? []).forEach((p) => map.set(p.user_id, { user_id: p.user_id, display_name: p.display_name, roles: [] }));
    (roles ?? []).forEach((r) => {
      const row = map.get(r.user_id) ?? { user_id: r.user_id, display_name: null, roles: [] };
      row.roles.push(r.role);
      map.set(r.user_id, row);
    });
    setRows([...map.values()]);
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const setRole = async (user_id: string, role: "admin" | "editor" | "viewer", add: boolean) => {
    if (add) {
      const { error } = await supabase.from("user_roles").insert({ user_id, role });
      if (error) return toast({ title: "Erreur", description: error.message, variant: "destructive" });
    } else {
      const { error } = await supabase.from("user_roles").delete().eq("user_id", user_id).eq("role", role);
      if (error) return toast({ title: "Erreur", description: error.message, variant: "destructive" });
    }
    load();
  };

  return (
    <AdminSection title="Utilisateurs" description="Gérez les rôles d'accès à l'administration" loading={loading}>
      {rows.length === 0 ? <p className="text-sm text-muted-foreground text-center py-6">Aucun utilisateur.</p> : (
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
                  <Button size="sm" variant="outline" onClick={() => setRole(r.user_id, "admin", true)}><Shield className="w-3 h-3 mr-1" /> Admin</Button>
                ) : (
                  <Button size="sm" variant="outline" onClick={() => setRole(r.user_id, "admin", false)}><ShieldOff className="w-3 h-3 mr-1" /> Retirer admin</Button>
                )}
                {!r.roles.includes("editor") ? (
                  <Button size="sm" variant="outline" onClick={() => setRole(r.user_id, "editor", true)}><Pencil className="w-3 h-3 mr-1" /> Éditeur</Button>
                ) : (
                  <Button size="sm" variant="outline" onClick={() => setRole(r.user_id, "editor", false)}>Retirer éditeur</Button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
      <p className="text-xs text-muted-foreground mt-4">
        💡 Le premier compte créé doit être promu admin manuellement via la base de données.
      </p>
    </AdminSection>
  );
};
