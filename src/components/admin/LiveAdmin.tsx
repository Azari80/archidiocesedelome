import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { AdminSection } from "./AdminSection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Plus, Pencil, Trash2, Radio } from "lucide-react";

type Live = {
  id: string; title: string; description: string | null;
  youtube_url: string; youtube_video_id: string | null;
  thumbnail_url: string | null; scheduled_at: string; status: string;
};

const extractYouTubeId = (url: string): string | null => {
  const m = url.match(/(?:youtube\.com\/(?:watch\?v=|live\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  return m?.[1] ?? null;
};

export const LiveAdmin = () => {
  const { toast } = useToast();
  const [items, setItems] = useState<Live[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Live | null>(null);
  const [form, setForm] = useState({ title: "", description: "", youtube_url: "", scheduled_at: "", status: "upcoming" });

  const load = async () => {
    setLoading(true);
    const { data } = await supabase.from("live_streams").select("*").order("scheduled_at", { ascending: false });
    setItems(data ?? []); setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const reset = () => { setEditing(null); setForm({ title: "", description: "", youtube_url: "", scheduled_at: "", status: "upcoming" }); };

  const openEdit = (l: Live) => {
    setEditing(l);
    setForm({
      title: l.title, description: l.description ?? "", youtube_url: l.youtube_url,
      scheduled_at: l.scheduled_at.slice(0, 16), status: l.status,
    });
    setOpen(true);
  };

  const save = async () => {
    const ytId = extractYouTubeId(form.youtube_url);
    if (!ytId) return toast({ title: "URL YouTube invalide", variant: "destructive" });
    const payload = {
      ...form,
      youtube_video_id: ytId,
      thumbnail_url: `https://img.youtube.com/vi/${ytId}/maxresdefault.jpg`,
      scheduled_at: new Date(form.scheduled_at).toISOString(),
    };
    const { error } = editing
      ? await supabase.from("live_streams").update(payload).eq("id", editing.id)
      : await supabase.from("live_streams").insert(payload);
    if (error) return toast({ title: "Erreur", description: error.message, variant: "destructive" });
    toast({ title: editing ? "Diffusion modifiée" : "Diffusion programmée" });
    setOpen(false); reset(); load();
  };

  const remove = async (id: string) => {
    const { error } = await supabase.from("live_streams").delete().eq("id", id);
    if (error) return toast({ title: "Erreur de suppression", description: error.message, variant: "destructive" });
    toast({ title: "Diffusion supprimée" });
    load();
  };

  const statusVariant = (s: string) => s === "live" ? "default" : s === "upcoming" ? "secondary" : "outline";

  return (
    <AdminSection
      title="Diffusions YouTube en direct"
      description="Programmez la diffusion en direct des célébrations et événements"
      loading={loading}
      action={
        <Dialog open={open} onOpenChange={(v) => { setOpen(v); if (!v) reset(); }}>
          <DialogTrigger asChild><Button size="sm"><Plus className="w-4 h-4 mr-1" /> Nouvelle diffusion</Button></DialogTrigger>
          <DialogContent className="max-w-xl">
            <DialogHeader><DialogTitle>{editing ? "Modifier" : "Nouvelle"} diffusion</DialogTitle></DialogHeader>
            <div className="space-y-3">
              <div><Label>Titre</Label><Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
              <div>
                <Label>URL YouTube (live ou vidéo)</Label>
                <Input placeholder="https://www.youtube.com/watch?v=..." value={form.youtube_url} onChange={(e) => setForm({ ...form, youtube_url: e.target.value })} />
              </div>
              <div><Label>Date et heure</Label><Input type="datetime-local" value={form.scheduled_at} onChange={(e) => setForm({ ...form, scheduled_at: e.target.value })} /></div>
              <div>
                <Label>Statut</Label>
                <select className="w-full h-10 rounded-md border border-input bg-background px-3" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                  <option value="upcoming">À venir</option>
                  <option value="live">En direct</option>
                  <option value="ended">Terminée</option>
                </select>
              </div>
              <div><Label>Description</Label><Textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
              <Button className="w-full" onClick={save}>Enregistrer</Button>
            </div>
          </DialogContent>
        </Dialog>
      }
    >
      {items.length === 0 ? <p className="text-sm text-muted-foreground text-center py-6">Aucune diffusion.</p> : (
        <div className="divide-y divide-border">
          {items.map((l) => (
            <div key={l.id} className="py-3 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                {l.thumbnail_url && <img src={l.thumbnail_url} alt="" className="w-20 h-12 object-cover rounded shrink-0" />}
                <div className="min-w-0">
                  <p className="font-medium truncate">{l.title}</p>
                  <p className="text-xs text-muted-foreground">{new Date(l.scheduled_at).toLocaleString("fr-FR")}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Badge variant={statusVariant(l.status)}>
                  {l.status === "live" && <Radio className="w-3 h-3 mr-1 animate-pulse" />}
                  {l.status}
                </Badge>
                <Button size="icon" variant="ghost" onClick={() => openEdit(l)}><Pencil className="w-4 h-4" /></Button>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button size="icon" variant="ghost"><Trash2 className="w-4 h-4 text-destructive" /></Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Supprimer cette diffusion ?</AlertDialogTitle>
                      <AlertDialogDescription>« {l.title} » sera définitivement supprimée. Cette action est irréversible.</AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Annuler</AlertDialogCancel>
                      <AlertDialogAction onClick={() => remove(l.id)} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Supprimer</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </div>
          ))}
        </div>
      )}
    </AdminSection>
  );
};
