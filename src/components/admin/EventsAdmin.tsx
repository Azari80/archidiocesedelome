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
import { Plus, Pencil, Trash2 } from "lucide-react";

type Ev = {
  id: string; title: string; description: string | null; location: string | null;
  start_date: string; end_date: string | null; event_type: string | null;
  image_url: string | null; status: string;
};

export const EventsAdmin = () => {
  const { toast } = useToast();
  const [items, setItems] = useState<Ev[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Ev | null>(null);
  const [form, setForm] = useState({
    title: "", description: "", location: "", start_date: "", end_date: "",
    event_type: "celebration", image_url: "", status: "published",
  });

  const load = async () => {
    setLoading(true);
    const { data } = await supabase.from("events").select("*").order("start_date", { ascending: true });
    setItems(data ?? []); setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const reset = () => {
    setEditing(null);
    setForm({ title: "", description: "", location: "", start_date: "", end_date: "", event_type: "celebration", image_url: "", status: "published" });
  };

  const openEdit = (e: Ev) => {
    setEditing(e);
    setForm({
      title: e.title, description: e.description ?? "", location: e.location ?? "",
      start_date: e.start_date.slice(0, 16), end_date: e.end_date ? e.end_date.slice(0, 16) : "",
      event_type: e.event_type ?? "celebration", image_url: e.image_url ?? "", status: e.status,
    });
    setOpen(true);
  };

  const save = async () => {
    const payload = {
      ...form,
      end_date: form.end_date || null,
      start_date: new Date(form.start_date).toISOString(),
    };
    const { error } = editing
      ? await supabase.from("events").update(payload).eq("id", editing.id)
      : await supabase.from("events").insert(payload);
    if (error) return toast({ title: "Erreur", description: error.message, variant: "destructive" });
    toast({ title: editing ? "Événement modifié" : "Événement créé" });
    setOpen(false); reset(); load();
  };

  const remove = async (id: string) => {
    if (!confirm("Supprimer cet événement ?")) return;
    await supabase.from("events").delete().eq("id", id);
    load();
  };

  return (
    <AdminSection
      title="Agenda" description="Événements et célébrations" loading={loading}
      action={
        <Dialog open={open} onOpenChange={(v) => { setOpen(v); if (!v) reset(); }}>
          <DialogTrigger asChild><Button size="sm"><Plus className="w-4 h-4 mr-1" /> Nouvel événement</Button></DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader><DialogTitle>{editing ? "Modifier" : "Nouvel"} événement</DialogTitle></DialogHeader>
            <div className="space-y-3">
              <div><Label>Titre</Label><Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><Label>Début</Label><Input type="datetime-local" value={form.start_date} onChange={(e) => setForm({ ...form, start_date: e.target.value })} /></div>
                <div><Label>Fin (optionnel)</Label><Input type="datetime-local" value={form.end_date} onChange={(e) => setForm({ ...form, end_date: e.target.value })} /></div>
              </div>
              <div><Label>Lieu</Label><Input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} /></div>
              <div>
                <Label>Type</Label>
                <select className="w-full h-10 rounded-md border border-input bg-background px-3" value={form.event_type} onChange={(e) => setForm({ ...form, event_type: e.target.value })}>
                  <option value="celebration">Célébration</option>
                  <option value="ordination">Ordination</option>
                  <option value="pelerinage">Pèlerinage</option>
                  <option value="reunion">Réunion</option>
                  <option value="formation">Formation</option>
                  <option value="autre">Autre</option>
                </select>
              </div>
              <div><Label>Image (URL)</Label><Input value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} /></div>
              <div><Label>Description</Label><Textarea rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
              <div>
                <Label>Statut</Label>
                <select className="w-full h-10 rounded-md border border-input bg-background px-3" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                  <option value="draft">Brouillon</option>
                  <option value="published">Publié</option>
                </select>
              </div>
              <Button className="w-full" onClick={save}>Enregistrer</Button>
            </div>
          </DialogContent>
        </Dialog>
      }
    >
      {items.length === 0 ? <p className="text-sm text-muted-foreground text-center py-6">Aucun événement.</p> : (
        <div className="divide-y divide-border">
          {items.map((e) => (
            <div key={e.id} className="py-3 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="font-medium truncate">{e.title}</p>
                <p className="text-xs text-muted-foreground">{new Date(e.start_date).toLocaleString("fr-FR")} · {e.location || "—"}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Badge variant={e.status === "published" ? "default" : "secondary"}>{e.status}</Badge>
                <Button size="icon" variant="ghost" onClick={() => openEdit(e)}><Pencil className="w-4 h-4" /></Button>
                <Button size="icon" variant="ghost" onClick={() => remove(e.id)}><Trash2 className="w-4 h-4 text-destructive" /></Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </AdminSection>
  );
};
