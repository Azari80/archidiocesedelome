import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { AdminSection } from "./AdminSection";
import { ImageUploader } from "./ImageUploader";
import { PdfUploader } from "./PdfUploader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { resolveArticlePublication } from "@/lib/articlePublication";
import { useToast } from "@/hooks/use-toast";
import { Plus, Pencil, Trash2 } from "lucide-react";

type Nomination = {
  id: string;
  year: number;
  decree_number: string | null;
  title: string;
  excerpt: string | null;
  content: string | null;
  cover_image_url: string | null;
  pdf_url: string | null;
  category: string | null;
  status: string;
  published_at: string | null;
};

const toLocalInput = (iso: string | null) => {
  if (!iso) return "";
  const d = new Date(iso);
  const off = d.getTimezoneOffset();
  return new Date(d.getTime() - off * 60000).toISOString().slice(0, 16);
};

export const NominationsAdmin = () => {
  const { toast } = useToast();
  const [items, setItems] = useState<Nomination[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Nomination | null>(null);
  const emptyForm = {
    year: new Date().getFullYear(),
    decree_number: "",
    title: "",
    excerpt: "",
    content: "",
    category: "",
    cover_image_url: "",
    pdf_url: "",
    status: "draft",
    published_at: "",
  };
  const [form, setForm] = useState(emptyForm);

  const load = async () => {
    setLoading(true);
    const { data } = await supabase.from("nominations").select("*").order("year", { ascending: false }).order("created_at", { ascending: false });
    setItems(data ?? []);
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const reset = () => { setEditing(null); setForm(emptyForm); };

  const openEdit = (n: Nomination) => {
    setEditing(n);
    setForm({
      year: n.year,
      decree_number: n.decree_number ?? "",
      title: n.title,
      excerpt: n.excerpt ?? "",
      content: n.content ?? "",
      category: n.category ?? "",
      cover_image_url: n.cover_image_url ?? "",
      pdf_url: n.pdf_url ?? "",
      status: n.status,
      published_at: toLocalInput(n.published_at),
    });
    setOpen(true);
  };

  const save = async () => {
    let publication: ReturnType<typeof resolveArticlePublication>;
    try {
      publication = resolveArticlePublication(form.status, form.published_at, editing);
    } catch (error) {
      toast({ title: "Publication invalide", description: error instanceof Error ? error.message : undefined, variant: "destructive" });
      return;
    }
    const payload = {
      year: Number(form.year),
      decree_number: form.decree_number || null,
      title: form.title,
      excerpt: form.excerpt || null,
      content: form.content || null,
      category: form.category || null,
      cover_image_url: form.cover_image_url || null,
      pdf_url: form.pdf_url || null,
      ...publication,
    };
    const { error } = editing
      ? await supabase.from("nominations").update(payload).eq("id", editing.id)
      : await supabase.from("nominations").insert(payload);
    if (error) return toast({ title: "Erreur", description: error.message, variant: "destructive" });
    toast({ title: editing ? "Nomination modifiée" : "Nomination créée" });
    setOpen(false); reset(); load();
  };

  const remove = async (id: string) => {
    if (!confirm("Supprimer cette nomination ?")) return;
    const { error } = await supabase.from("nominations").delete().eq("id", id);
    if (error) return toast({ title: "Erreur", description: error.message, variant: "destructive" });
    load();
  };

  return (
    <AdminSection
      title="Nominations diocésaines"
      description="Décrets, nominations et communications officielles (avec programmation possible)"
      loading={loading}
      action={
        <Dialog open={open} onOpenChange={(v) => { setOpen(v); if (!v) reset(); }}>
          <DialogTrigger asChild><Button size="sm"><Plus className="w-4 h-4 mr-1" /> Nouvelle nomination</Button></DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader><DialogTitle>{editing ? "Modifier" : "Nouvelle"} nomination</DialogTitle></DialogHeader>
            <div className="space-y-3">
              <ImageUploader label="Image de couverture" value={form.cover_image_url} onChange={(u) => setForm({ ...form, cover_image_url: u })} />
              <PdfUploader label="Document PDF (décret)" value={form.pdf_url} onChange={(u) => setForm({ ...form, pdf_url: u })} />
              <div className="grid grid-cols-2 gap-3">
                <div><Label>Année</Label><Input type="number" value={form.year} onChange={(e) => setForm({ ...form, year: Number(e.target.value) })} /></div>
                <div><Label>N° du décret</Label><Input value={form.decree_number} onChange={(e) => setForm({ ...form, decree_number: e.target.value })} placeholder="ex: N° 340/24" /></div>
              </div>
              <div><Label htmlFor="publication-title">Titre</Label><Input id="publication-title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
              <div><Label>Catégorie</Label><Input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="ex: Nominations, Communication officielle…" /></div>
              <div><Label>Résumé</Label><Textarea rows={2} value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} /></div>
              <div><Label>Contenu (optionnel)</Label><Textarea rows={6} value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} /></div>
              <div>
                <Label htmlFor="publication-date">Date / heure de publication (optionnel — programmation)</Label>
                <Input id="publication-date" type="datetime-local" value={form.published_at} onChange={(e) => setForm({ ...form, published_at: e.target.value })} />
                <p className="text-xs text-muted-foreground mt-1">La date ne programme la publication que si le statut « Publié » est choisi. En brouillon, la date de publication n’est pas conservée. Heure locale de votre appareil.</p>
              </div>
              <div>
                <Label htmlFor="publication-status">Statut</Label>
                <select id="publication-status" className="w-full h-10 rounded-md border border-input bg-background px-3" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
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
      {items.length === 0 ? (
        <p className="text-sm text-muted-foreground text-center py-6">Aucune nomination. Créez la première.</p>
      ) : (
        <div className="divide-y divide-border">
          {items.map((n) => {
            const scheduled = n.status === "published" && n.published_at && new Date(n.published_at) > new Date();
            return (
              <div key={n.id} className="py-3 flex items-center justify-between gap-4">
                <div className="min-w-0 flex items-center gap-3">
                  {n.cover_image_url && <img src={n.cover_image_url} alt="" className="w-12 h-12 rounded object-cover shrink-0" />}
                  <div className="min-w-0">
                    <p className="font-medium truncate">{n.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {n.year} · {n.decree_number || "—"} · {scheduled ? `Programmé ${new Date(n.published_at!).toLocaleString("fr-FR")}` : (n.pdf_url ? "PDF ✓" : "PDF manquant")}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Badge variant={scheduled ? "outline" : n.status === "published" ? "default" : "secondary"}>
                    {scheduled ? "Programmé" : n.status}
                  </Badge>
                  <Button size="icon" variant="ghost" onClick={() => openEdit(n)}><Pencil className="w-4 h-4" /></Button>
                  <Button size="icon" variant="ghost" onClick={() => remove(n.id)}><Trash2 className="w-4 h-4 text-destructive" /></Button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </AdminSection>
  );
};
