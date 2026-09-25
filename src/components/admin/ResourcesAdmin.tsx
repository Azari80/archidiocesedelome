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
import { Plus, Pencil, Trash2, Upload, Loader2, FileText } from "lucide-react";

type Resource = {
  id: string;
  category: string;
  icon: string | null;
  title: string;
  description: string | null;
  file_url: string;
  format: string | null;
  sort_order: number;
  status: string;
};

const CATEGORIES = [
  "Documents officiels",
  "Catéchèse",
  "Liturgie & musique sacrée",
  "Sacrements",
  "Formation",
  "Pastorale des jeunes & familles",
  "Vie paroissiale",
];

const ICONS = ["FileText", "BookOpen", "Music", "Heart", "GraduationCap", "Users", "Church"];

export const ResourcesAdmin = () => {
  const { toast } = useToast();
  const [items, setItems] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [editing, setEditing] = useState<Resource | null>(null);
  const [form, setForm] = useState({
    category: CATEGORIES[0],
    icon: "FileText",
    title: "",
    description: "",
    file_url: "",
    format: "PDF",
    sort_order: 0,
    status: "published",
  });

  const load = async () => {
    setLoading(true);
    const { data } = await (supabase as any)
      .from("resources")
      .select("*")
      .order("category")
      .order("created_at", { ascending: false });
    setItems((data as Resource[]) ?? []);
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const reset = () => {
    setEditing(null);
    setForm({ category: CATEGORIES[0], icon: "FileText", title: "", description: "", file_url: "", format: "PDF", sort_order: 0, status: "published" });
  };

  const openEdit = (r: Resource) => {
    setEditing(r);
    setForm({
      category: r.category, icon: r.icon ?? "FileText", title: r.title,
      description: r.description ?? "", file_url: r.file_url, format: r.format ?? "PDF",
      sort_order: r.sort_order, status: r.status,
    });
    setOpen(true);
  };

  const handleFile = async (file: File) => {
    setUploading(true);
    const path = `documents/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.\-_]/g, "_")}`;
    const { error } = await supabase.storage.from("archidiocese-media").upload(path, file, { cacheControl: "3600", upsert: false });
    if (error) { setUploading(false); return toast({ title: "Erreur upload", description: error.message, variant: "destructive" }); }
    const { data } = supabase.storage.from("archidiocese-media").getPublicUrl(path);
    const ext = file.name.split(".").pop()?.toUpperCase() ?? "PDF";
    setForm((f) => ({ ...f, file_url: data.publicUrl, format: f.format || ext }));
    setUploading(false);
    toast({ title: "Document téléversé" });
  };

  const save = async () => {
    if (!form.title || !form.file_url) {
      return toast({ title: "Champs requis", description: "Titre et fichier sont requis", variant: "destructive" });
    }
    const payload = { ...form };
    const { error } = editing
      ? await (supabase as any).from("resources").update(payload).eq("id", editing.id)
      : await (supabase as any).from("resources").insert(payload);
    if (error) return toast({ title: "Erreur", description: error.message, variant: "destructive" });
    toast({ title: editing ? "Ressource modifiée" : "Ressource créée" });
    setOpen(false); reset(); load();
  };

  const remove = async (id: string) => {
    if (!confirm("Supprimer cette ressource ?")) return;
    const { error } = await (supabase as any).from("resources").delete().eq("id", id);
    if (error) return toast({ title: "Erreur", description: error.message, variant: "destructive" });
    load();
  };

  const grouped = items.reduce<Record<string, Resource[]>>((acc, r) => {
    (acc[r.category] ||= []).push(r); return acc;
  }, {});

  return (
    <AdminSection
      title="Ressources"
      description="Documents téléchargeables affichés sur la page Ressources"
      loading={loading}
      action={
        <Dialog open={open} onOpenChange={(v) => { setOpen(v); if (!v) reset(); }}>
          <DialogTrigger asChild><Button size="sm"><Plus className="w-4 h-4 mr-1" /> Nouvelle ressource</Button></DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader><DialogTitle>{editing ? "Modifier" : "Nouvelle"} ressource</DialogTitle></DialogHeader>
            <div className="space-y-3">
              <div>
                <Label>Catégorie</Label>
                <select className="w-full h-10 rounded-md border border-input bg-background px-3"
                  value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <Label>Icône</Label>
                <select className="w-full h-10 rounded-md border border-input bg-background px-3"
                  value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })}>
                  {ICONS.map((i) => <option key={i} value={i}>{i}</option>)}
                </select>
              </div>
              <div><Label>Titre</Label><Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
              <div><Label>Description</Label><Textarea rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
              <div className="space-y-2">
                <Label>Fichier (PDF, DOC, etc.)</Label>
                {form.file_url ? (
                  <div className="flex items-center gap-2 p-3 rounded-md border border-border bg-muted/40">
                    <FileText className="w-5 h-5 text-accent" />
                    <a href={form.file_url} target="_blank" rel="noreferrer" className="text-sm truncate flex-1 text-accent underline">{form.file_url}</a>
                    <Button size="sm" variant="ghost" onClick={() => setForm({ ...form, file_url: "" })}>Retirer</Button>
                  </div>
                ) : (
                  <label className="flex items-center justify-center gap-2 h-20 border-2 border-dashed border-border rounded-md cursor-pointer hover:bg-muted/50 transition-colors">
                    {uploading ? <Loader2 className="w-5 h-5 animate-spin text-accent" /> : (<><Upload className="w-5 h-5 text-muted-foreground" /><span className="text-sm text-muted-foreground">Téléverser un document</span></>)}
                    <input type="file" className="hidden" onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])} />
                  </label>
                )}
                <Input placeholder="ou collez une URL" value={form.file_url} onChange={(e) => setForm({ ...form, file_url: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><Label>Format (badge)</Label><Input value={form.format} onChange={(e) => setForm({ ...form, format: e.target.value })} /></div>
                <div><Label>Ordre</Label><Input type="number" value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: Number(e.target.value) })} /></div>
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
      {items.length === 0 ? (
        <p className="text-sm text-muted-foreground text-center py-6">Aucune ressource. Créez la première.</p>
      ) : (
        <div className="space-y-6">
          {Object.entries(grouped).map(([cat, list]) => (
            <div key={cat}>
              <p className="text-xs font-semibold uppercase tracking-wider text-navy-dark/70 mb-2">{cat}</p>
              <div className="divide-y divide-border border border-border rounded-md">
                {list.map((r) => (
                  <div key={r.id} className="p-3 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="font-medium truncate">{r.title}</p>
                      <p className="text-xs text-muted-foreground truncate">{r.description || "—"}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Badge variant={r.status === "published" ? "default" : "secondary"}>{r.format || "PDF"}</Badge>
                      <Button size="icon" variant="ghost" onClick={() => openEdit(r)}><Pencil className="w-4 h-4" /></Button>
                      <Button size="icon" variant="ghost" onClick={() => remove(r.id)}><Trash2 className="w-4 h-4 text-destructive" /></Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </AdminSection>
  );
};
