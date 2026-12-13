import { EditorialOverview } from "./EditorialOverview";
import { carousel, publication, stage } from "@/lib/editorial";
import { renderRichText } from "@/lib/richText";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { AdminSection } from "./AdminSection";
import { ImageUploader } from "./ImageUploader";
import { PdfUploader } from "./PdfUploader";
import { RichTextEditor } from "./RichTextEditor";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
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
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const toLocalInput = (iso: string | null) => {
  if (!iso) return "";
  const d = new Date(iso);
  const off = d.getTimezoneOffset();
  return new Date(d.getTime() - off * 60000).toISOString().slice(0, 16);
};

export const ArticlesAdmin = () => {
  const { toast } = useToast();
  const cache = useQueryClient();
  const [uploading, setUploading] = useState(0);
  const changeUploads = (delta: number) => setUploading((n) => n + delta);
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);
  const [galleryUrl, setGalleryUrl] = useState("");
  const { categories } = useCategories();
  const [items, setItems] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Article | null>(null);
  const [preview, setPreview] = useState(false);
  const [form, setForm] = useState({
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    category: "",
    cover_image_url: "",
    status: "draft",
    published_at: "",
    show_in_slider: false,
    slider_order: 0,
    article_type: "",
    pull_quote: "",
    caption: "",
    pdf_url: "",
    video_url: "",
    gallery: [] as string[],
    slider_position: "center center",
    slider_position_custom: "",
  });

  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("articles")
      .select("*")
      .order("created_at", { ascending: false });
    setFailed(!!error);
    setItems((data ?? []) as Article[]);
    setLoading(false);
  };
  useEffect(() => {
    load();
  }, []);

  const reset = () => {
    setEditing(null);
    setGalleryUrl("");
    setPreview(false);
    setForm({
      title: "",
      slug: "",
      excerpt: "",
      content: "",
      category: "",
      cover_image_url: "",
      status: "draft",
      published_at: "",
      show_in_slider: false,
      slider_order: 0,
      article_type: "",
      pull_quote: "",
      caption: "",
      pdf_url: "",
      video_url: "",
      gallery: [],
      slider_position: "center center",
      slider_position_custom: "",
    });
  };

  const openEdit = (a: Article) => {
    setEditing(a);
    setPreview(false);
    const pos = a.slider_position ?? "center center";
    const isPreset = SLIDER_POSITIONS.some(
      (p) => p.v === pos && p.v !== "custom",
    );
    setForm({
      title: a.title,
      slug: a.slug,
      excerpt: a.excerpt ?? "",
      content: a.content,
      category: a.category ?? "",
      cover_image_url: a.cover_image_url ?? "",
      status: a.status,
      published_at: toLocalInput(a.published_at),
      show_in_slider: Boolean(a.show_in_slider),
      slider_order: a.slider_order ?? 0,
      article_type: a.article_type ?? "",
      pull_quote: a.pull_quote ?? "",
      caption: a.caption ?? "",
      pdf_url: a.pdf_url ?? "",
      video_url: a.video_url ?? "",
      gallery: Array.isArray(a.gallery_urls)
        ? (a.gallery_urls as string[])
        : [],
      slider_position: isPreset ? pos : "custom",
      slider_position_custom: isPreset ? "" : pos,
    });
    setOpen(true);
  };

  const save = async () => {
    if (saving || uploading) return;
    if (!form.title.trim() || !(form.slug.trim() || slugify(form.title)))
      return toast({
        title: "Renseignez un titre et une adresse valides.",
        variant: "destructive",
      });
    if (
      form.show_in_slider &&
      !form.cover_image_url.trim() &&
      form.status === "published"
    )
      return toast({
        title: "Ajoutez une couverture ou désactivez le carrousel.",
        variant: "destructive",
      });
    const { status, published_at: publishedIso } = publication(
      form.status,
      editing?.published_at &&
        toLocalInput(editing.published_at) === form.published_at
        ? editing.published_at
        : form.published_at,
    );
    setSaving(true);
    try {
      const payload = {
        title: form.title,
        slug: form.slug.trim() || slugify(form.title),
        excerpt: form.excerpt,
        content: form.content,
        category: form.category,
        cover_image_url: form.cover_image_url || null,
        status,
        published_at: publishedIso,
        show_in_slider: form.show_in_slider,
        slider_order: Number(form.slider_order) || 0,
        article_type: form.article_type || null,
        pull_quote: form.pull_quote || null,
        caption: form.caption || null,
        pdf_url: form.pdf_url || null,
        video_url: form.video_url || null,
        gallery_urls: form.gallery,
        slider_position:
          (form.slider_position === "custom"
            ? form.slider_position_custom.trim() || null
            : form.slider_position) || null,
      };
      const { error } = editing
        ? await supabase
            .from("articles")
            .update(payload)
            .eq("id", editing.id)
            .select("id")
            .single()
        : await supabase.from("articles").insert(payload).select("id").single();
      if (error)
        return toast({
          title: "Erreur",
          description: error.message,
          variant: "destructive",
        });
      toast({ title: editing ? "Article modifié" : "Article créé" });
      void cache.invalidateQueries({ queryKey: ["home-articles"] });
      setOpen(false);
      reset();
      load();
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id: string) => {
    if (!confirm("Supprimer cet article ?")) return;
    const { error } = await supabase.from("articles").delete().eq("id", id);
    if (error)
      return toast({
        title: "Erreur",
        description: error.message,
        variant: "destructive",
      });
    void cache.invalidateQueries({ queryKey: ["home-articles"] });
    load();
  };

  const scheduled =
    form.status === "published" &&
    !!form.published_at &&
    Date.parse(form.published_at) > Date.now();
  const action =
    form.status === "draft"
      ? "Enregistrer le brouillon"
      : scheduled
        ? "Programmer la publication"
        : editing?.status === "published"
          ? "Mettre à jour la publication"
          : "Publier maintenant";
  const position =
    form.slider_position === "custom"
      ? form.slider_position_custom
      : form.slider_position;
  function projectedPosition() {
    if (!form.cover_image_url.trim())
      return "Ajoutez une couverture pour participer au carrousel.";
    if (form.status !== "published")
      return "Ce brouillon reste invisible sur le site.";
    if (scheduled) return "La position sera déterminée à la publication.";
    const candidate = {
      ...form,
      id: editing?.id ?? "new",
      slug: form.slug || slugify(form.title),
      ...publication(form.status, form.published_at),
    };
    const rows = editing
      ? items.map((a) => (a.id === editing.id ? candidate : a))
      : [candidate, ...items];
    const rank = carousel(rows).findIndex((a) => a === candidate);
    return rank < 0
      ? "Hors sélection. Vérifiez le rang, la date et les doublons de titre ou de photo."
      : "Position estimée après enregistrement — " + (rank + 1) + " sur 4";
  }
  return (
    <AdminSection
      title="Actualités"
      description="Rédaction, programmation et sélection des couvertures"
      loading={loading}
      action={
        <Dialog
          open={open}
          onOpenChange={(v) => {
            if (saving || uploading) return;
            if (
              !v &&
              !window.confirm(
                "Fermer l’éditeur et abandonner les modifications non enregistrées ?",
              )
            )
              return;
            setOpen(v);
            if (!v) reset();
          }}
        >
          <DialogTrigger asChild>
            <Button size="sm">
              <Plus className="w-4 h-4 mr-1" /> Nouvel article
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-3xl max-h-[92dvh] overflow-x-hidden overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editing ? "Modifier" : "Nouvel"} article
              </DialogTitle>
            </DialogHeader>
            <div className="sticky -top-6 z-20 bg-background py-3 flex flex-wrap items-center justify-between gap-2 border-b">
              <Button
                variant="outline"
                onClick={(event) => {
                  event.currentTarget
                    .closest('[role="dialog"]')
                    ?.scrollTo(0, 0);
                  setPreview(!preview);
                }}
              >
                {preview ? "Retour à la rédaction" : "Prévisualiser l’article"}
              </Button>
              <span className="text-xs text-muted-foreground">
                {form.content.trim().split(/\s+/).filter(Boolean).length} mots ·{" "}
                {form.gallery.length} photos
              </span>
            </div>
            {preview && (
              <article className="space-y-4 break-words">
                <p className="uppercase tracking-wider text-xs">
                  {form.category} · Aperçu privé
                </p>
                <h2 className="font-serif text-3xl">
                  {form.title || "Sans titre"}
                </h2>
                <p>{form.excerpt}</p>
                {form.cover_image_url && (
                  <figure>
                    <img
                      src={form.cover_image_url}
                      alt=""
                      className="aspect-video w-full object-cover rounded-xl"
                      style={{ objectPosition: position }}
                    />
                    <figcaption>{form.caption}</figcaption>
                  </figure>
                )}
                {form.pull_quote && (
                  <blockquote className="border-l-2 border-gold pl-4 font-serif text-xl italic">
                    {form.pull_quote}
                  </blockquote>
                )}
                {renderRichText(form.content)}
                <div className="grid grid-cols-2 gap-2">
                  {form.gallery.map((url, i) => (
                    <img src={url} alt="" key={i} />
                  ))}
                </div>
              </article>
            )}
            <div className="space-y-3" hidden={preview}>
              <ImageUploader
                onTransfer={changeUploads}
                label="Image de couverture"
                value={form.cover_image_url}
                onChange={(u) =>
                  setForm((old) => ({ ...old, cover_image_url: u }))
                }
              />
              <div>
                <Label>Légende de l'image</Label>
                <Input
                  value={form.caption}
                  onChange={(e) =>
                    setForm({ ...form, caption: e.target.value })
                  }
                  placeholder="Crédit ou description courte"
                />
              </div>
              <div>
                <Label>Titre</Label>
                <Input
                  aria-label="Titre de l’article"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                />
              </div>
              <div>
                <Label>Slug (auto si vide)</Label>
                <Input
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>Catégorie</Label>
                  <select
                    className="w-full h-10 rounded-md border border-input bg-background px-3"
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                  >
                    <option value="">— Choisir —</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                    {form.category &&
                      !categories.some((c) => c.name === form.category) && (
                        <option value={form.category}>{form.category}</option>
                      )}
                  </select>
                </div>
                <div>
                  <Label>Type d'actualité</Label>
                  <select
                    className="w-full h-10 rounded-md border border-input bg-background px-3"
                    value={form.article_type}
                    onChange={(e) =>
                      setForm({ ...form, article_type: e.target.value })
                    }
                  >
                    {ARTICLE_TYPES.map((t) => (
                      <option key={t.v} value={t.v}>
                        {t.l}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <Label>Résumé</Label>
                <Textarea
                  rows={2}
                  value={form.excerpt}
                  onChange={(e) =>
                    setForm({ ...form, excerpt: e.target.value })
                  }
                />
              </div>
              <RichTextEditor
                value={form.content}
                onChange={(v) => setForm({ ...form, content: v })}
              />
              <div>
                <Label>Citation mise en valeur (optionnel)</Label>
                <Textarea
                  rows={2}
                  value={form.pull_quote}
                  onChange={(e) =>
                    setForm({ ...form, pull_quote: e.target.value })
                  }
                  placeholder="Une phrase forte à mettre en exergue"
                />
              </div>

              <div className="rounded-lg border border-gold-light/40 bg-gold/5 p-3 space-y-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 accent-[hsl(var(--gold-dark))]"
                    checked={form.show_in_slider}
                    onChange={(e) =>
                      setForm({ ...form, show_in_slider: e.target.checked })
                    }
                  />
                  <span className="text-sm font-medium">
                    Proposer au carrousel de l’accueil (4 images distinctes
                    maximum)
                  </span>
                </label>
                {form.show_in_slider && (
                  <div className="space-y-2 sm:pl-6">
                    <p role="status" className="text-sm font-semibold">
                      {projectedPosition()}
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      <Label className="text-xs">Rang croissant</Label>
                      <Input
                        type="number"
                        className="w-24 h-8"
                        step="1"
                        aria-label="Rang du carrousel"
                        value={form.slider_order}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            slider_order: Number(e.target.value),
                          })
                        }
                      />
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Label className="text-xs whitespace-nowrap">
                        Position de l'image
                      </Label>
                      <select
                        className="h-8 rounded-md border border-input bg-background px-2 text-sm"
                        value={form.slider_position}
                        onChange={(e) =>
                          setForm({ ...form, slider_position: e.target.value })
                        }
                      >
                        {SLIDER_POSITIONS.map((p) => (
                          <option key={p.v} value={p.v}>
                            {p.l}
                          </option>
                        ))}
                      </select>
                    </div>
                    {form.slider_position === "custom" && (
                      <div className="flex items-center gap-2">
                        <Input
                          className="h-8 text-sm"
                          value={form.slider_position_custom}
                          onChange={(e) =>
                            setForm({
                              ...form,
                              slider_position_custom: e.target.value,
                            })
                          }
                          placeholder="ex : 50% 30%"
                        />
                      </div>
                    )}
                    <p className="text-xs text-muted-foreground">
                      Choisissez « Haut (visages) » pour les portraits et photos
                      de groupe afin d'éviter de couper les visages.
                    </p>
                  </div>
                )}
              </div>

              <PdfUploader
                label="Document PDF associé (optionnel)"
                value={form.pdf_url}
                onChange={(u) => setForm((old) => ({ ...old, pdf_url: u }))}
              />
              <div>
                <Label>Vidéo associée (URL YouTube, optionnel)</Label>
                <Input
                  value={form.video_url}
                  onChange={(e) =>
                    setForm({ ...form, video_url: e.target.value })
                  }
                  placeholder="https://youtu.be/…"
                />
              </div>

              <div>
                <Label>Galerie d'images (optionnel)</Label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-2">
                  {form.gallery.map((url, i) => (
                    <div
                      key={i}
                      className="relative group rounded-md overflow-hidden border border-border"
                    >
                      <img
                        src={url}
                        alt=""
                        className="w-full h-20 object-cover"
                      />
                      <button
                        type="button"
                        className="text-xs font-semibold p-2"
                        onClick={() =>
                          setForm({
                            ...form,
                            cover_image_url: url,
                            gallery: form.gallery.flatMap((image, j) =>
                              j !== i
                                ? [image]
                                : form.cover_image_url
                                  ? [form.cover_image_url]
                                  : [],
                            ),
                            caption: "",
                          })
                        }
                      >
                        Choisir en couverture
                      </button>
                      <button
                        type="button"
                        aria-label={"Retirer la photo " + (i + 1)}
                        onClick={() =>
                          setForm({
                            ...form,
                            gallery: form.gallery.filter((_, idx) => idx !== i),
                          })
                        }
                        className="absolute top-1 right-1 bg-background/80 rounded-full p-2 transition"
                      >
                        <X className="w-3.5 h-3.5 text-destructive" />
                      </button>
                    </div>
                  ))}
                </div>
                <ImageUploader
                  onTransfer={changeUploads}
                  label="Ajouter une image à la galerie"
                  value={galleryUrl}
                  onChange={setGalleryUrl}
                />
                {galleryUrl && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      const url = galleryUrl.trim();
                      if (
                        !/^https?:\/\//i.test(url) ||
                        form.gallery.includes(url)
                      )
                        return toast({
                          title: "Adresse invalide ou photo déjà présente.",
                        });
                      setForm({ ...form, gallery: [...form.gallery, url] });
                      setGalleryUrl("");
                    }}
                  >
                    Ajouter cette photo
                  </Button>
                )}
              </div>

              <div>
                <Label>
                  Date / heure de publication (optionnel — programmation)
                </Label>
                <Input
                  type="datetime-local"
                  value={form.published_at}
                  onChange={(e) =>
                    setForm({ ...form, published_at: e.target.value })
                  }
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Heure locale (
                  {Intl.DateTimeFormat().resolvedOptions().timeZone}). Seul le
                  statut « Publié » active la programmation.
                </p>
              </div>
              <div>
                <Label>Statut</Label>
                <select
                  className="w-full h-10 rounded-md border border-input bg-background px-3"
                  aria-label="Statut"
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                >
                  <option value="draft">Brouillon</option>
                  <option value="published">Publié</option>
                </select>
              </div>
            </div>
            <div className="space-y-2">
              {galleryUrl && (
                <p role="alert">
                  Ajoutez la photo en attente ou retirez-la avant de continuer.
                </p>
              )}
              {scheduled && (
                <p>
                  Publication à Lomé le{" "}
                  {new Date(form.published_at).toLocaleString("fr-FR", {
                    timeZone: "Africa/Lome",
                  })}
                </p>
              )}
              <Button
                disabled={saving || !!galleryUrl || uploading > 0}
                className="w-full"
                onClick={save}
              >
                {uploading
                  ? "Transfert en cours…"
                  : saving
                    ? "Enregistrement…"
                    : action}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      }
    >
      {failed ? (
        <Button onClick={load}>Chargement impossible · Réessayer</Button>
      ) : (
        <EditorialOverview items={items} edit={openEdit}>
          {(rows) =>
            rows.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-6">
                Aucun article à afficher.
              </p>
            ) : (
              <div className="divide-y divide-border">
                {rows.map((a) => {
                  const scheduled =
                    a.status === "published" &&
                    a.published_at &&
                    new Date(a.published_at) > new Date();
                  return (
                    <div
                      key={a.id}
                      className="py-3 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2"
                    >
                      <div className="min-w-0 flex items-center gap-3">
                        {a.cover_image_url && (
                          <img
                            src={a.cover_image_url}
                            loading="lazy"
                            alt=""
                            className="w-12 h-12 rounded object-cover shrink-0"
                          />
                        )}
                        <div className="min-w-0">
                          <p className="font-medium truncate">{a.title}</p>
                          <p className="text-xs text-muted-foreground">
                            {a.category || "—"} ·{" "}
                            {scheduled
                              ? `Programmé ${new Date(a.published_at!).toLocaleString("fr-FR")}`
                              : a.slug}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <Badge
                          variant={
                            scheduled
                              ? "outline"
                              : a.status === "published"
                                ? "default"
                                : "secondary"
                          }
                        >
                          {stage(a) === "Sans date"
                            ? "Sans date"
                            : scheduled
                              ? "Programmé"
                              : a.status === "published"
                                ? "Publié"
                                : "Brouillon"}
                        </Badge>
                        <Button
                          size="icon"
                          variant="ghost"
                          aria-label={"Modifier " + a.title}
                          onClick={() => openEdit(a)}
                        >
                          <Pencil className="w-4 h-4" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          aria-label={"Supprimer " + a.title}
                          onClick={() => remove(a.id)}
                        >
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )
          }
        </EditorialOverview>
      )}
    </AdminSection>
  );
};
