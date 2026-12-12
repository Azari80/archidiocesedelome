import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { uploadOptimizedImage } from "@/lib/uploadImage";
import { AdminSection } from "./AdminSection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { Plus, Trash2, Image as ImageIcon, Video, FileText } from "lucide-react";

type M = { id: string; title: string; description: string | null; media_type: string; url: string; thumbnail_url: string | null; category: string | null; status: string };

export const MediaAdmin = () => {
  const { toast } = useToast();
  const [items, setItems] = useState<M[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", media_type: "photo", url: "", thumbnail_url: "", category: "", status: "published" });
  const [uploading, setUploading] = useState(false);

  const load = async () => {
    setLoading(true);
    const { data } = await supabase.from("media").select("*").order("created_at", { ascending: false });
    setItems(data ?? []); setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const onUpload = async (file: File) => {
    setUploading(true);
    try {
      // Les images sont converties en WebP ; vidéos et PDF partent tels quels.
      const up = await uploadOptimizedImage(file);
      setForm((f) => ({ ...f, url: up.publicUrl }));
      toast({ title: "Fichier téléversé", description: up.summary });
    } catch (e) {
      toast({ title: "Erreur upload", description: (e as Error).message, variant: "destructive" });
    } finally {
      setUploading(false);
    }
  };

  const save = async () => {
    const { error } = await supabase.from("media").insert(form);
    if (error) return toast({ title: "Erreur", description: error.message, variant: "destructive" });
    toast({ title: "Média ajouté" });
    setOpen(false);
    setForm({ title: "", description: "", media_type: "photo", url: "", thumbnail_url: "", category: "", status: "published" });
    load();
  };

  const remove = async (id: string) => {
    if (!confirm("Supprimer ce média ?")) return;
    await supabase.from("media").delete().eq("id", id);
    load();
  };

  const Icon = ({ t }: { t: string }) => t === "video" ? <Video className="w-4 h-4" /> : t === "document" ? <FileText className="w-4 h-4" /> : <ImageIcon className="w-4 h-4" />;

  return (
    <AdminSection
      title="Médiathèque" description="Photos, vidéos, documents" loading={loading}
      action={
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild><Button size="sm"><Plus className="w-4 h-4 mr-1" /> Ajouter</Button></DialogTrigger>
          <DialogContent className="max-w-xl max-h-[90vh] flex flex-col p-0 gap-0">
            <DialogHeader className="px-6 pt-6 pb-3 border-b border-border shrink-0"><DialogTitle>Nouveau média</DialogTitle></DialogHeader>
            <div className="space-y-3 overflow-y-auto px-6 py-4 flex-1">
              <div><Label>Titre</Label><Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
              <div>
                <Label>Type</Label>
                <select className="w-full h-10 rounded-md border border-input bg-background px-3" value={form.media_type} onChange={(e) => setForm({ ...form, media_type: e.target.value })}>
                  <option value="photo">Image</option>
                  <option value="video">Vidéo</option>
                  <option value="document">Document</option>
                  <option value="audio">Audio</option>
                </select>
              </div>
              <div>
                <Label>Fichier</Label>
                <Input type="file" disabled={uploading} onChange={(e) => e.target.files?.[0] && onUpload(e.target.files[0])} />
                {form.url && <p className="text-xs text-muted-foreground mt-1 truncate">URL : {form.url}</p>}
              </div>
              <div><Label>Ou URL externe</Label><Input value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} /></div>
              <div><Label>Vignette (optionnel)</Label><Input value={form.thumbnail_url} onChange={(e) => setForm({ ...form, thumbnail_url: e.target.value })} /></div>
              <div><Label>Catégorie</Label><Input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} /></div>
              <div><Label>Description</Label><Textarea rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
            </div>
            <div className="flex justify-end gap-2 px-6 py-4 border-t border-border bg-background shrink-0">
              <Button variant="outline" onClick={() => setOpen(false)}>Annuler</Button>
              <Button onClick={save} disabled={!form.url || !form.title}>Enregistrer</Button>
            </div>
          </DialogContent>
        </Dialog>
      }
    >
      {items.length === 0 ? <p className="text-sm text-muted-foreground text-center py-6">Aucun média.</p> : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {items.map((m) => (
            <div key={m.id} className="border border-border rounded-lg overflow-hidden group">
              <div className="aspect-square bg-muted flex items-center justify-center overflow-hidden">
                {m.media_type === "photo" || m.media_type === "image" ? (
                  <img src={m.thumbnail_url || m.url} alt={m.title} className="w-full h-full object-cover" />
                ) : (
                  <Icon t={m.media_type} />
                )}
              </div>
              <div className="p-2 flex items-center justify-between gap-2">
                <p className="text-xs truncate flex-1">{m.title}</p>
                <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => remove(m.id)}><Trash2 className="w-3 h-3 text-destructive" /></Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </AdminSection>
  );
};
