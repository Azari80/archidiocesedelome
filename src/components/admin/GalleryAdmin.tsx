import { useEffect, useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { AdminSection } from "./AdminSection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Upload, Loader2, Trash2, ArrowUp, ArrowDown, Eye, EyeOff, Save } from "lucide-react";

type Photo = {
  id: string;
  album: string;
  title: string | null;
  caption: string | null;
  image_url: string;
  display_order: number;
  status: string;
};

const ALBUM = "journee-historique";

export const GalleryAdmin = () => {
  const { toast } = useToast();
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [edits, setEdits] = useState<Record<string, { title: string; caption: string }>>({});
  const inputRef = useRef<HTMLInputElement>(null);

  const load = async () => {
    setLoading(true);
    const { data } = await (supabase as any)
      .from("gallery_photos")
      .select("*")
      .eq("album", ALBUM)
      .order("display_order", { ascending: true });
    const list = (data as Photo[]) ?? [];
    setPhotos(list);
    setEdits(Object.fromEntries(list.map((p) => [p.id, { title: p.title ?? "", caption: p.caption ?? "" }])));
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const handleFiles = async (files: FileList | null) => {
    if (!files || !files.length) return;
    setUploading(true);
    const maxOrder = photos.reduce((m, p) => Math.max(m, p.display_order), 0);
    const rows: any[] = [];
    let idx = 0;
    for (const file of Array.from(files)) {
      const path = `gallery/${ALBUM}/${Date.now()}-${idx}-${file.name.replace(/[^a-zA-Z0-9.\-_]/g, "_")}`;
      const { error: upErr } = await supabase.storage.from("archidiocese-media").upload(path, file, {
        cacheControl: "3600", upsert: false, contentType: file.type || "image/jpeg",
      });
      if (upErr) { toast({ title: "Erreur upload", description: upErr.message, variant: "destructive" }); continue; }
      const { data } = supabase.storage.from("archidiocese-media").getPublicUrl(path);
      rows.push({ album: ALBUM, image_url: data.publicUrl, display_order: maxOrder + 1 + idx, status: "published" });
      idx++;
    }
    if (rows.length) {
      const { error } = await (supabase as any).from("gallery_photos").insert(rows);
      if (error) toast({ title: "Erreur enregistrement", description: error.message, variant: "destructive" });
      else toast({ title: `${rows.length} photo(s) téléversée(s)` });
    }
    setUploading(false);
    if (inputRef.current) inputRef.current.value = "";
    load();
  };

  const move = async (id: string, dir: -1 | 1) => {
    const i = photos.findIndex((p) => p.id === id);
    const j = i + dir;
    if (i < 0 || j < 0 || j >= photos.length) return;
    const a = photos[i], b = photos[j];
    await (supabase as any).from("gallery_photos").update({ display_order: b.display_order }).eq("id", a.id);
    await (supabase as any).from("gallery_photos").update({ display_order: a.display_order }).eq("id", b.id);
    load();
  };

  const toggleStatus = async (p: Photo) => {
    const next = p.status === "published" ? "draft" : "published";
    await (supabase as any).from("gallery_photos").update({ status: next }).eq("id", p.id);
    load();
  };

  const saveCaption = async (p: Photo) => {
    const e = edits[p.id];
    if (!e) return;
    const { error } = await (supabase as any).from("gallery_photos").update({ title: e.title || null, caption: e.caption || null }).eq("id", p.id);
    if (error) return toast({ title: "Erreur", description: error.message, variant: "destructive" });
    toast({ title: "Légende enregistrée" });
    load();
  };

  const remove = async (id: string) => {
    if (!confirm("Supprimer cette photo ?")) return;
    const { error } = await (supabase as any).from("gallery_photos").delete().eq("id", id);
    if (error) return toast({ title: "Erreur", description: error.message, variant: "destructive" });
    load();
  };

  return (
    <AdminSection
      title="Une journée historique en images"
      description="Galerie officielle de la prise de possession canonique — réutilisable pour les publications et le PowerPoint."
      loading={loading}
      action={
        <div>
          <input ref={inputRef} type="file" accept="image/*" multiple className="hidden" onChange={(e) => handleFiles(e.target.files)} />
          <Button size="sm" onClick={() => inputRef.current?.click()} disabled={uploading}>
            {uploading ? <Loader2 className="w-4 h-4 mr-1 animate-spin" /> : <Upload className="w-4 h-4 mr-1" />}
            Téléverser plusieurs photos
          </Button>
        </div>
      }
    >
      {photos.length === 0 ? (
        <p className="text-sm text-muted-foreground text-center py-8">Aucune photo. Téléversez les images officielles.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {photos.map((p, i) => (
            <div key={p.id} className="rounded-lg border border-border bg-card overflow-hidden">
              <div className="relative aspect-video bg-muted">
                <img src={p.image_url} alt={p.title ?? ""} className="w-full h-full object-cover" loading="lazy" />
                <Badge className="absolute top-2 left-2" variant={p.status === "published" ? "default" : "secondary"}>
                  {p.status === "published" ? "Publié" : "Brouillon"}
                </Badge>
              </div>
              <div className="p-3 space-y-2">
                <Input
                  placeholder="Titre (optionnel)"
                  value={edits[p.id]?.title ?? ""}
                  onChange={(e) => setEdits({ ...edits, [p.id]: { ...edits[p.id], title: e.target.value, caption: edits[p.id]?.caption ?? "" } })}
                />
                <Input
                  placeholder="Légende (optionnel)"
                  value={edits[p.id]?.caption ?? ""}
                  onChange={(e) => setEdits({ ...edits, [p.id]: { ...edits[p.id], caption: e.target.value, title: edits[p.id]?.title ?? "" } })}
                />
                <div className="flex flex-wrap gap-1.5">
                  <Button size="sm" variant="outline" onClick={() => saveCaption(p)}><Save className="w-3.5 h-3.5 mr-1" />Enregistrer</Button>
                  <Button size="sm" variant="ghost" onClick={() => move(p.id, -1)} disabled={i === 0}><ArrowUp className="w-3.5 h-3.5" /></Button>
                  <Button size="sm" variant="ghost" onClick={() => move(p.id, 1)} disabled={i === photos.length - 1}><ArrowDown className="w-3.5 h-3.5" /></Button>
                  <Button size="sm" variant="ghost" onClick={() => toggleStatus(p)}>
                    {p.status === "published" ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => remove(p.id)}><Trash2 className="w-3.5 h-3.5 text-destructive" /></Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </AdminSection>
  );
};
