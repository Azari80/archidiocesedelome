import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { AdminSection } from "./AdminSection";
import { ImageUploader } from "./ImageUploader";
import { GalleryUploader } from "./GalleryUploader";
import { PdfUploader } from "./PdfUploader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Plus, Pencil, Trash2, Star } from "lucide-react";

type Ev = {
  id: string; title: string; description: string | null; location: string | null;
  start_date: string; end_date: string | null; event_type: string | null;
  image_url: string | null; status: string; publish_at: string | null;
  gallery_images: string[]; pdf_url: string | null; external_url: string | null;
  featured: boolean; display_order: number;
};

const toLocalInput = (iso: string | null) => {
  if (!iso) return "";
  const d = new Date(iso);
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
};

export const EventsAdmin = () => {
  const { toast } = useToast();
  const [items, setItems] = useState<Ev[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Ev | null>(null);
  const [form, setForm] = useState({
    title: "", description: "", location: "", start_date: "", end_date: "",
    event_type: "celebration", image_url: "", status: "published", publish_at: "",
    gallery_images: [] as string[], pdf_url: "", external_url: "", featured: false, display_order: 0,
  });

  const load = async () => {
    setLoading(true);
    const { data } = await supabase
      .from("events")
      .select("*")
      .order("display_order", { ascending: true })
      .order("start_date", { ascending: true });
    setItems((data ?? []) as Ev[]); setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const reset = () => {
    setEditing(null);
    setForm({ title: "", description: "", location: "", start_date: "", end_date: "", event_type: "celebration", image_url: "", status: "published", publish_at: "", gallery_images: [], pdf_url: "", external_url: "", featured: false, display_order: 0 });
  };

  const openEdit = (e: Ev) => {
    setEditing(e);
    setForm({
      title: e.title, description: e.description ?? "", location: e.location ?? "",
      start_date: toLocalInput(e.start_date), end_date: toLocalInput(e.end_date),
      event_type: e.event_type ?? "celebration", image_url: e.image_url ?? "",
      status: e.status, publish_at: toLocalInput(e.publish_at),
      gallery_images: e.gallery_images ?? [], pdf_url: e.pdf_url ?? "",
      external_url: e.external_url ?? "", featured: e.featured ?? false,
      display_order: e.display_order ?? 0,
    });
    setOpen(true);
  };

  const save = async () => {
    let { status, publish_at } = form;
    let publishIso: string | null = null;
    if (publish_at) {
      const d = new Date(publish_at);
      publishIso = d.toISOString();
      status = "published"; // visibilité contrôlée par la date côté front
    }
    const payload = {
      title: form.title,
      description: form.description,
      location: form.location,
      start_date: new Date(form.start_date).toISOString(),
      end_date: form.end_date ? new Date(form.end_date).toISOString() : null,
      event_type: form.event_type,
      image_url: form.image_url || null,
      status,
      publish_at: publishIso,
      gallery_images: form.gallery_images,
      pdf_url: form.pdf_url || null,
      external_url: form.external_url || null,
      featured: form.featured,
      display_order: Number(form.display_order) || 0,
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
      title="Agenda" description="Événements et célébrations (avec programmation possible)" loading={loading}
      action={
        <Dialog open={open} onOpenChange={(v) => { setOpen(v); if (!v) reset(); }}>
          <DialogTrigger asChild><Button size="sm"><Plus className="w-4 h-4 mr-1" /> Nouvel événement</Button></DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader><DialogTitle>{editing ? "Modifier" : "Nouvel"} événement</DialogTitle></DialogHeader>
            <div className="space-y-3">
              <ImageUploader label="Image de couverture" value={form.image_url} onChange={(u) => setForm({ ...form, image_url: u })} />
              <div><Label>Titre</Label><Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
              <div><Label>Description</Label><Textarea rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><Label>Date début</Label><Input type="datetime-local" value={form.start_date} onChange={(e) => setForm({ ...form, start_date: e.target.value })} /></div>
                <div><Label>Date fin (optionnel)</Label><Input type="datetime-local" value={form.end_date} onChange={(e) => setForm({ ...form, end_date: e.target.value })} /></div>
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
              <GalleryUploader value={form.gallery_images} onChange={(g) => setForm({ ...form, gallery_images: g })} />
              <PdfUploader label="Affiche PDF (optionnel)" value={form.pdf_url} onChange={(u) => setForm({ ...form, pdf_url: u })} />
              <div><Label>Lien externe (optionnel)</Label><Input type="url" placeholder="https://…" value={form.external_url} onChange={(e) => setForm({ ...form, external_url: e.target.value })} /></div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>Ordre d'affichage</Label>
                  <Input type="number" value={form.display_order} onChange={(e) => setForm({ ...form, display_order: Number(e.target.value) })} />
                  <p className="text-xs text-muted-foreground mt-1">Plus petit = affiché en premier.</p>
                </div>
                <div className="flex items-center justify-between rounded-md border border-input px-3 h-10 mt-6">
                  <Label className="cursor-pointer">À la une</Label>
                  <Switch checked={form.featured} onCheckedChange={(v) => setForm({ ...form, featured: v })} />
                </div>
              </div>
              <div>
                <Label>Programmer la publication (optionnel)</Label>
                <Input type="datetime-local" value={form.publish_at} onChange={(e) => setForm({ ...form, publish_at: e.target.value })} />
                <p className="text-xs text-muted-foreground mt-1">Si dans le futur, l'événement sera publié automatiquement à cette date.</p>
              </div>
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
          {items.map((e) => {
            const scheduled = e.status === "published" && e.publish_at && new Date(e.publish_at) > new Date();
            return (
              <div key={e.id} className="py-3 flex items-center justify-between gap-4">
                <div className="min-w-0 flex items-center gap-3">
                  {e.image_url && <img src={e.image_url} alt="" className="w-12 h-12 rounded object-cover shrink-0" />}
                  <div className="min-w-0">
                    <p className="font-medium truncate">{e.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(e.start_date).toLocaleString("fr-FR")} · {e.location || "—"}
                      {scheduled && ` · Publication ${new Date(e.publish_at!).toLocaleString("fr-FR")}`}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {e.featured && (
                    <Badge variant="outline" className="gap-1"><Star className="w-3 h-3 text-gold-dark" /> À la une</Badge>
                  )}
                  <Badge variant={scheduled ? "outline" : e.status === "published" ? "default" : "secondary"}>
                    {scheduled ? "Programmé" : e.status}
                  </Badge>
                  <Button size="icon" variant="ghost" onClick={() => openEdit(e)}><Pencil className="w-4 h-4" /></Button>
                  <Button size="icon" variant="ghost" onClick={() => remove(e.id)}><Trash2 className="w-4 h-4 text-destructive" /></Button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </AdminSection>
  );
};
