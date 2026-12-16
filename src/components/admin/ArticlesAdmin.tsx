import { useEffect, useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { AdminSection } from "./AdminSection";
import { ImageUploader } from "./ImageUploader";
import { PdfUploader } from "./PdfUploader";
import { RichTextEditor } from "./RichTextEditor";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { resolveArticlePublication } from "@/lib/articlePublication";
import { useAuth } from "@/hooks/useAuth";
import { useCategories } from "@/hooks/useCategories";
import { Plus, Pencil, Trash2, X } from "lucide-react";

type Article = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  category: string | null;
  cover_image_url: string | null;
  status: string;
  published_at: string | null;
  show_in_slider?: boolean;
  slider_order?: number;
  article_type?: string | null;
  pull_quote?: string | null;
  caption?: string | null;
  pdf_url?: string | null;
  video_url?: string | null;
  gallery_urls?: unknown;
  slider_position?: string | null;
};

const SLIDER_POSITIONS = [
  { v: "center center", l: "Centre" },
  { v: "center top", l: "Haut (visages)" },
  { v: "center bottom", l: "Bas" },
  { v: "left center", l: "Gauche" },
  { v: "right center", l: "Droite" },
  { v: "custom", l: "Personnalisée" },
];

const ARTICLE_TYPES = [
  { v: "", l: "—" },
  { v: "majeure", l: "Actualité majeure" },
  { v: "communique", l: "Communiqué officiel" },
  { v: "historique", l: "Actualité historique" },
];

const slugify = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const toLocalInput = (iso: string | null) => {
  if (!iso) return "";
  const d = new Date(iso);
  const off = d.getTimezoneOffset();
  return new Date(d.getTime() - off * 60000).toISOString().slice(0, 16);
};

export const ArticlesAdmin = () => {
  const { toast } = useToast();
  const { isAdmin } = useAuth();
  const { categories } = useCategories();
  const [items, setItems] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [saving, setSaving] = useState(false);
  const mutationPending = useRef(false);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Article | null>(null);
  const [preview, setPreview] = useState(false);
  const [form, setForm] = useState({
    title: "", slug: "", excerpt: "", content: "", category: "",
    cover_image_url: "", status: "draft", published_at: "",
    show_in_slider: false, slider_order: 0, article_type: "",
    pull_quote: "", caption: "", pdf_url: "", video_url: "", gallery: [] as string[],
    slider_position: "center center", slider_position_custom: "",
  });

  const load = async () => {
    setLoading(true);
    setLoadError(false);
    try {
      const { data, error } = await supabase.from("articles").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      setItems((data ?? []) as Article[]);
    } catch {
      setItems([]);
      setLoadError(true);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => { load(); }, []);

  const reset = () => {
    setEditing(null);
    setPreview(false);
    setForm({
      title: "", slug: "", excerpt: "", content: "", category: "", cover_image_url: "", status: "draft", published_at: "",
      show_in_slider: false, slider_order: 0, article_type: "", pull_quote: "", caption: "", pdf_url: "", video_url: "", gallery: [],
      slider_position: "center center", slider_position_custom: "",
    });
  };

  const openEdit = (a: Article) => {
    setEditing(a);
    setPreview(false);
    const pos = a.slider_position ?? "center center";
    const isPreset = SLIDER_POSITIONS.some((p) => p.v === pos && p.v !== "custom");
    setForm({
      title: a.title, slug: a.slug, excerpt: a.excerpt ?? "", content: a.content,
      category: a.category ?? "", cover_image_url: a.cover_image_url ?? "", status: a.status,
      published_at: toLocalInput(a.published_at),
      show_in_slider: Boolean(a.show_in_slider), slider_order: a.slider_order ?? 0,
      article_type: a.article_type ?? "", pull_quote: a.pull_quote ?? "", caption: a.caption ?? "",
      pdf_url: a.pdf_url ?? "", video_url: a.video_url ?? "",
      gallery: Array.isArray(a.gallery_urls) ? (a.gallery_urls as string[]) : [],
      slider_position: isPreset ? pos : "custom",
      slider_position_custom: isPreset ? "" : pos,
    });
    setOpen(true);
  };

  const save = async () => {
    if (mutationPending.current || loading || loadError) return;
    const title = form.title.trim();
    const slug = form.slug.trim() || slugify(title);
    if (!title || !slug) {
      toast({ title: "Titre ou lien manquant", description: "Renseignez le titre et un slug valide.", variant: "destructive" });
      return;
    }
    let publication: ReturnType<typeof resolveArticlePublication>;
    try {
      publication = resolveArticlePublication(form.status, form.published_at, editing);
    } catch (error) {
      toast({ title: "Publication invalide", description: error instanceof Error ? error.message : undefined, variant: "destructive" });
      return;
    }

    const payload = {
      title,
      slug,
      excerpt: form.excerpt,
      content: form.content,
      category: form.category,
      cover_image_url: form.cover_image_url || null,
      ...publication,
      show_in_slider: form.show_in_slider,
      slider_order: Number(form.slider_order) || 0,
      article_type: form.article_type || null,
      pull_quote: form.pull_quote || null,
      caption: form.caption || null,
      pdf_url: form.pdf_url || null,
      video_url: form.video_url || null,
      gallery_urls: form.gallery,
      slider_position: (form.slider_position === "custom"
        ? form.slider_position_custom.trim() || null
        : form.slider_position) || null,
    };
    mutationPending.current = true;
    setSaving(true);
    try {
      const { error } = editing
        ? await supabase.from("articles").update(payload).eq("id", editing.id).select("id").single()
        : await supabase.from("articles").insert(payload).select("id").single();
      if (error) throw error;
      toast({ title: editing ? "Article modifié" : "Article créé" });
      setOpen(false);
      reset();
      await load();
    } catch {
      toast({ title: "Enregistrement impossible", description: "Vérifiez vos droits et le lien de l’article, puis réessayez. Votre saisie est conservée.", variant: "destructive" });
    } finally {
      mutationPending.current = false;
      setSaving(false);
    }
  };

  const remove = async (id: string) => {
    if (!isAdmin || mutationPending.current || loading || loadError || !confirm("Supprimer cet article ?")) return;
    mutationPending.current = true;
    setSaving(true);
    try {
      const { error } = await supabase.from("articles").delete().eq("id", id).select("id").single();
      if (error) throw error;
      toast({ title: "Article supprimé" });
      await load();
    } catch {
      toast({ title: "Suppression impossible", description: "Vérifiez vos droits, puis réessayez.", variant: "destructive" });
    } finally {
      mutationPending.current = false;
      setSaving(false);
    }
  };

  return (
    <AdminSection
      title="Actualités"
      description="Articles publiés sur le site (avec programmation possible)"
      loading={loading}
      action={
        <Dialog open={open} onOpenChange={(v) => { if (mutationPending.current) return; setOpen(v); if (!v) reset(); }}>
          <DialogTrigger asChild><Button size="sm" disabled={loading || loadError || saving}><Plus className="w-4 h-4 mr-1" /> Nouvel article</Button></DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader><DialogTitle>{editing ? "Modifier" : "Nouvel"} article</DialogTitle></DialogHeader>
            <fieldset disabled={saving} className="space-y-3">
              <ImageUploader label="Image de couverture" value={form.cover_image_url} onChange={(u) => setForm({ ...form, cover_image_url: u })} />
              <div><Label>Légende de l'image</Label><Input value={form.caption} onChange={(e) => setForm({ ...form, caption: e.target.value })} placeholder="Crédit ou description courte" /></div>
              <div><Label htmlFor="publication-title">Titre</Label><Input id="publication-title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
              <div><Label>Slug (auto si vide)</Label><Input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} /></div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>Catégorie</Label>
                  <select className="w-full h-10 rounded-md border border-input bg-background px-3" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                    <option value="">— Choisir —</option>
                    {categories.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
                    {form.category && !categories.some((c) => c.name === form.category) && (
                      <option value={form.category}>{form.category}</option>
                    )}
                  </select>
                </div>
                <div>
                  <Label>Type d'actualité</Label>
                  <select className="w-full h-10 rounded-md border border-input bg-background px-3" value={form.article_type} onChange={(e) => setForm({ ...form, article_type: e.target.value })}>
                    {ARTICLE_TYPES.map((t) => <option key={t.v} value={t.v}>{t.l}</option>)}
                  </select>
                </div>
              </div>
              <div><Label>Résumé</Label><Textarea rows={2} value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} /></div>
              <RichTextEditor value={form.content} onChange={(v) => setForm({ ...form, content: v })} />
              <div><Label>Citation mise en valeur (optionnel)</Label><Textarea rows={2} value={form.pull_quote} onChange={(e) => setForm({ ...form, pull_quote: e.target.value })} placeholder="Une phrase forte à mettre en exergue" /></div>

              <div className="rounded-lg border border-gold-light/40 bg-gold/5 p-3 space-y-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 accent-[hsl(var(--gold-dark))]" checked={form.show_in_slider} onChange={(e) => setForm({ ...form, show_in_slider: e.target.checked })} />
                  <span className="text-sm font-medium">Afficher dans le slider principal</span>
                </label>
                {form.show_in_slider && (
                  <div className="space-y-2 pl-6">
                    <div className="flex items-center gap-2">
                      <Label className="text-xs">Ordre dans le slider</Label>
                      <Input type="number" className="w-24 h-8" value={form.slider_order} onChange={(e) => setForm({ ...form, slider_order: Number(e.target.value) })} />
                    </div>
                    <div className="flex items-center gap-2">
                      <Label className="text-xs whitespace-nowrap">Position de l'image</Label>
                      <select className="h-8 rounded-md border border-input bg-background px-2 text-sm" value={form.slider_position} onChange={(e) => setForm({ ...form, slider_position: e.target.value })}>
                        {SLIDER_POSITIONS.map((p) => <option key={p.v} value={p.v}>{p.l}</option>)}
                      </select>
                    </div>
                    {form.slider_position === "custom" && (
                      <div className="flex items-center gap-2">
                        <Input className="h-8 text-sm" value={form.slider_position_custom} onChange={(e) => setForm({ ...form, slider_position_custom: e.target.value })} placeholder="ex : 50% 30%" />
                      </div>
                    )}
                    <p className="text-xs text-muted-foreground">Choisissez « Haut (visages) » pour les portraits et photos de groupe afin d'éviter de couper les visages.</p>
                  </div>
                )}
              </div>

              <PdfUploader label="Document PDF associé (optionnel)" value={form.pdf_url} onChange={(u) => setForm({ ...form, pdf_url: u })} />
              <div><Label>Vidéo associée (URL YouTube, optionnel)</Label><Input value={form.video_url} onChange={(e) => setForm({ ...form, video_url: e.target.value })} placeholder="https://youtu.be/…" /></div>

              <div>
                <Label>Galerie d'images (optionnel)</Label>
                <div className="grid grid-cols-3 gap-2 mb-2">
                  {form.gallery.map((url, i) => (
                    <div key={i} className="relative group rounded-md overflow-hidden border border-border">
                      <img src={url} alt="" className="w-full h-20 object-cover" />
                      <button type="button" onClick={() => setForm({ ...form, gallery: form.gallery.filter((_, idx) => idx !== i) })}
                        className="absolute top-1 right-1 bg-background/80 rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition">
                        <X className="w-3.5 h-3.5 text-destructive" />
                      </button>
                    </div>
                  ))}
                </div>
                <ImageUploader label="Ajouter une image à la galerie" value="" onChange={(u) => u && setForm({ ...form, gallery: [...form.gallery, u] })} />
              </div>

              <div>
                <Label htmlFor="publication-date">Date / heure de publication (optionnel — programmation)</Label>
                <Input id="publication-date" type="datetime-local" value={form.published_at} onChange={(e) => setForm({ ...form, published_at: e.target.value })} />
                <p className="text-xs text-muted-foreground mt-1">Une date future programme la publication uniquement si le statut « Publié » est choisi. En brouillon, la date de publication n’est pas conservée. Heure locale de votre appareil.</p>
              </div>
              <div>
                <Label htmlFor="publication-status">Statut</Label>
                <select id="publication-status" className="w-full h-10 rounded-md border border-input bg-background px-3" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                  <option value="draft">Brouillon</option>
                  <option value="published">Publié</option>
                </select>
              </div>
              <Button className="w-full" onClick={save} disabled={saving}>{saving ? "Enregistrement…" : "Enregistrer"}</Button>
            </fieldset>
          </DialogContent>
        </Dialog>
      }
    >
      {loadError ? (
        <div role="alert" className="space-y-3 py-4">
          <p>Impossible de charger les actualités. Aucune modification n’est possible pour le moment.</p>
          <Button onClick={load} variant="outline">Réessayer</Button>
        </div>
      ) : items.length === 0 ? (
        <p className="text-sm text-muted-foreground text-center py-6">Aucun article. Créez le premier.</p>
      ) : (
        <div className="divide-y divide-border">
          {items.map((a) => {
            const scheduled = a.status === "published" && a.published_at && new Date(a.published_at) > new Date();
            return (
              <div key={a.id} className="py-3 flex items-center justify-between gap-4">
                <div className="min-w-0 flex items-center gap-3">
                  {a.cover_image_url && <img src={a.cover_image_url} alt="" className="w-12 h-12 rounded object-cover shrink-0" />}
                  <div className="min-w-0">
                    <p className="font-medium truncate">{a.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {a.category || "—"} · {scheduled ? `Programmé ${new Date(a.published_at!).toLocaleString("fr-FR")}` : a.slug}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Badge variant={scheduled ? "outline" : a.status === "published" ? "default" : "secondary"}>
                    {scheduled ? "Programmé" : a.status}
                  </Badge>
                  <Button size="icon" variant="ghost" disabled={saving} aria-label="Modifier l’article" onClick={() => openEdit(a)}><Pencil className="w-4 h-4" /></Button>
                  {isAdmin && <Button size="icon" variant="ghost" disabled={saving} aria-label="Supprimer l’article" onClick={() => remove(a.id)}><Trash2 className="w-4 h-4 text-destructive" /></Button>}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </AdminSection>
  );
};
