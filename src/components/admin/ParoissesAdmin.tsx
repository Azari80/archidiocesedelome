import { useAuth } from "@/hooks/useAuth";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { AdminSection } from "./AdminSection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Pencil, Search, Database } from "lucide-react";

type Doy = { id: string; name: string; slug: string };
type Par = {
  id: string; name: string; slug: string; type: string; status: string;
  doyenne_id: string | null; patron: string | null; address: string | null;
  phone: string | null; email: string | null; description: string | null;
};

export const ParoissesAdmin = () => {
  const { isAdmin } = useAuth();
  const { toast } = useToast();
  const [doyennes, setDoyennes] = useState<Doy[]>([]);
  const [items, setItems] = useState<Par[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");
  const [doyFilter, setDoyFilter] = useState<string>("all");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Par | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [seeding, setSeeding] = useState(false);

  const [form, setForm] = useState({
    name: "", slug: "", type: "paroisse", doyenne_id: "", patron: "",
    address: "", phone: "", email: "", description: "", status: "published",
  });

  const load = async () => {
    setLoading(true);
    const [{ data: d }, { data: p }] = await Promise.all([
      supabase.from("doyennes").select("*").order("display_order"),
      supabase.from("paroisses").select("*").order("name"),
    ]);
    setLoaded(d !== null && p !== null);
    setDoyennes(d ?? []); setItems(p ?? []); setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const canSeed = isAdmin && loaded && !loading && items.length === 0 && doyennes.length === 0;
  const seed = async () => {
    if (!canSeed || seeding) return;
    if (!confirm("Initialiser cet annuaire vide avec les données historiques de 2025 ?")) return;
    setSeeding(true);
    const { data, error } = await supabase.functions.invoke("seed-paroisses");
    setSeeding(false);
    if (error) return toast({ title: "Erreur seed", description: error.message, variant: "destructive" });
    toast({ title: "Import terminé", description: `${data?.doyennes ?? 0} doyennés, ${data?.paroisses ?? 0} paroisses, ${data?.clergy ?? 0} membres du clergé.` });
    load();
  };

  const openEdit = (p: Par) => {
    setEditing(p);
    setForm({
      name: p.name, slug: p.slug, type: p.type, doyenne_id: p.doyenne_id ?? "",
      patron: p.patron ?? "", address: p.address ?? "", phone: p.phone ?? "",
      email: p.email ?? "", description: p.description ?? "", status: p.status,
    });
    setOpen(true);
  };

  const save = async () => {
    const payload = { ...form, doyenne_id: form.doyenne_id || null };
    const { error } = editing
      ? await supabase.from("paroisses").update(payload).eq("id", editing.id)
      : await supabase.from("paroisses").insert(payload);
    if (error) return toast({ title: "Erreur", description: error.message, variant: "destructive" });
    toast({ title: editing ? "Paroisse modifiée" : "Paroisse créée" });
    setOpen(false); load();
  };

  const filtered = items.filter((p) => {
    if (doyFilter !== "all" && p.doyenne_id !== doyFilter) return false;
    if (filter && !p.name.toLowerCase().includes(filter.toLowerCase())) return false;
    return true;
  });

  return (
    <AdminSection
      title="Paroisses" description={`${items.length} paroisses · ${doyennes.length} doyennés`} loading={loading}
      action={
        <div className="flex gap-2">
          {canSeed && <Button size="sm" variant="outline" onClick={seed} disabled={seeding}>
            <Database className="w-4 h-4 mr-1" /> {seeding ? "Import..." : "Initialiser (2025)"}
          </Button>}
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader><DialogTitle>Modifier paroisse</DialogTitle></DialogHeader>
              <div className="space-y-3">
                <div><Label>Nom</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>Type</Label>
                    <select className="w-full h-10 rounded-md border border-input bg-background px-3" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                      <option value="paroisse">Paroisse</option>
                      <option value="quasi-paroisse">Quasi-paroisse</option>
                      <option value="communaute">Communauté</option>
                      <option value="aumonerie">Aumônerie</option>
                    </select>
                  </div>
                  <div>
                    <Label>Doyenné</Label>
                    <select className="w-full h-10 rounded-md border border-input bg-background px-3" value={form.doyenne_id} onChange={(e) => setForm({ ...form, doyenne_id: e.target.value })}>
                      <option value="">—</option>
                      {doyennes.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
                    </select>
                  </div>
                </div>
                <div><Label>Saint patron</Label><Input value={form.patron} onChange={(e) => setForm({ ...form, patron: e.target.value })} /></div>
                <div><Label>Adresse</Label><Input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} /></div>
                <div className="grid grid-cols-2 gap-3">
                  <div><Label>Téléphone</Label><Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
                  <div><Label>Email</Label><Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
                </div>
                <div><Label>Description</Label><Textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
                <Button className="w-full" onClick={save}>Enregistrer</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      }
    >
      <div className="flex flex-col sm:flex-row gap-2 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Rechercher..." className="pl-9" value={filter} onChange={(e) => setFilter(e.target.value)} />
        </div>
        <select className="h-10 rounded-md border border-input bg-background px-3 text-sm" value={doyFilter} onChange={(e) => setDoyFilter(e.target.value)}>
          <option value="all">Tous les doyennés</option>
          {doyennes.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
        </select>
      </div>

      {filtered.length === 0 ? (
        <p className="text-sm text-muted-foreground text-center py-6">
          {canSeed ? "L’annuaire est vide." : "Aucune paroisse trouvée."}
        </p>
      ) : (
        <div className="divide-y divide-border max-h-[600px] overflow-y-auto">
          {filtered.map((p) => (
            <div key={p.id} className="py-3 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="font-medium truncate">{p.name}</p>
                <p className="text-xs text-muted-foreground">{p.patron || "—"}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Badge variant="outline" className="capitalize">{p.type}</Badge>
                <Button size="icon" variant="ghost" onClick={() => openEdit(p)}><Pencil className="w-4 h-4" /></Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </AdminSection>
  );
};
