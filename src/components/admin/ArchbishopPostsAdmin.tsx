import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { AdminSection } from "./AdminSection";
import { ImageUploader } from "./ImageUploader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { resolveArticlePublication } from "@/lib/articlePublication";
import { useToast } from "@/hooks/use-toast";
import { Plus, Pencil, Trash2 } from "lucide-react";

type Post = {
  id: string;
  category: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string | null;
  cover_image_url: string | null;
  display_date: string | null;
  status: string;
  published_at: string | null;
};

const CATEGORIES = [
  { v: "agenda", l: "Agenda" },
  { v: "catecheses", l: "Catéchèses" },
  { v: "homelies", l: "Homélies" },
  { v: "decrets", l: "Décrets" },
  { v: "publications", l: "Publications" },
  { v: "messages", l: "Messages pastoraux" },
];

const slugify = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const toLocalInput = (iso: string | null) => {
  if (!iso) return "";
  const d = new Date(iso);
  const off = d.getTimezoneOffset();
  return new Date(d.getTime() - off * 60000).toISOString().slice(0, 16);
};

export const ArchbishopPostsAdmin = () => {
  const { toast } = useToast();
  const [items, setItems] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Post | null>(null);
  const [form, setForm] = useState({
    category: "agenda", title: "", slug: "", excerpt: "", content: "",
    cover_image_url: "", status: "draft", display_date: "", published_at: "",
  });

  const load = async () => {
    setLoading(true);
    const { data } = await supabase.from("archbishop_posts").select("*").order("created_at", { ascending: false });
    setItems((data as Post[]) ?? []);
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const reset = () => {
    setEditing(null);
    setForm({ category: "agenda", title: "", slug: "", excerpt: "", content: "", cover_image_url: "", status: "draft", display_date: "", published_at: "" });
  };

  const openEdit = (p: Post) => {
    setEditing(p);
    setForm({
      category: p.category, title: p.title, slug: p.slug, excerpt: p.excerpt ?? "", content: p.content ?? "",
      cover_image_url: p.cover_image_url ?? "", status: p.status,
      display_date: toLocalInput(p.display_date), published_at: toLocalInput(p.published_at),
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
      category: form.category,
      title: form.title,
      slug: form.slug || slugify(form.title),
      excerpt: form.excerpt || null,
      content: form.content || null,
      cover_image_url: form.cover_image_url || null,
      display_date: form.display_date ? new Date(form.display_date).toISOString() : null,
      ...publication,
    };

    const { error } = editing
      ? await supabase.from("archbishop_posts").update(payload).eq("id", editing.id)
      : await supabase.from("archbishop_posts").insert(payload);
    if (error) return toast({ title: "Erreur", description: error.message, variant: "destructive" });
    toast({ title: editing ? "Contenu modifié" : "Contenu créé" });
    setOpen(false); reset(); load();
  };

  const remove = async (id: string) => {
    if (!confirm("Supprimer ce contenu ?")) return;
    const { error } = await supabase.from("archbishop_posts").delete().eq("id", id);
    if (error) return toast({ title: "Erreur", description: error.message, variant: "destructive" });
    load();
  };

  return (
    <AdminSection
      title="Coin de l'Archevêque"
      description="Agenda, catéchèses, homélies, décrets, publications, messages pastoraux."
      loading={loading}
      action={
        <Dialog open={open} onOpenChange={(v) => { setOpen(v); if (!v) reset(); }}>
          <DialogTrigger asChild><Button size="sm"><Plus className="w-4 h-4 mr-1" /> Nouveau contenu</Button></DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader><DialogTitle>{editing ? "Modifier" : "Nouveau"} contenu</DialogTitle></DialogHeader>
            <div className="space-y-3">
              <ImageUploader label="Image de couverture" value={form.cover_image_url} onChange={(u) => setForm({ ...form, cover_image_url: u })} />
              <div>
                <Label>Catégorie</Label>
                <select className="w-full h-10 rounded-md border border-input bg-background px-3" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                  {CATEGORIES.map((c) => <option key={c.v} value={c.v}>{c.l}</option>)}
                </select>
              </div>
              <div><Label htmlFor="publication-title">Titre</Label><Input id="publication-title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
              <div><Label>Slug (auto si vide)</Label><Input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} /></div>
              <div><Label>Date d'affichage</Label><Input type="datetime-local" value={form.display_date} onChange={(e) => setForm({ ...form, display_date: e.target.value })} /></div>
              <div><Label>Résumé</Label><Textarea rows={2} value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} /></div>
              <div><Label>Contenu</Label><Textarea rows={8} value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} /></div>
              <div>
                <Label htmlFor="publication-date">Date de publication (optionnel — programmation)</Label>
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
        <p className="text-sm text-muted-foreground text-center py-6">Aucun contenu. Créez le premier.</p>
      ) : (
        <div className="divide-y divide-border">
          {items.map((p) => (
            <div key={p.id} className="py-3 flex items-center justify-between gap-4">
              <div className="min-w-0 flex items-center gap-3">
                {p.cover_image_url && <img src={p.cover_image_url} alt="" className="w-12 h-12 rounded object-cover shrink-0" />}
                <div className="min-w-0">
                  <p className="font-medium truncate">{p.title}</p>
                  <p className="text-xs text-muted-foreground">{CATEGORIES.find((c) => c.v === p.category)?.l ?? p.category}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Badge variant={p.status === "published" ? "default" : "secondary"}>{p.status}</Badge>
                <Button size="icon" variant="ghost" onClick={() => openEdit(p)}><Pencil className="w-4 h-4" /></Button>
                <Button size="icon" variant="ghost" onClick={() => remove(p.id)}><Trash2 className="w-4 h-4 text-destructive" /></Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </AdminSection>
  );
};
