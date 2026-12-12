import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { AdminSection } from "./AdminSection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { Plus, Pencil, Trash2 } from "lucide-react";

type Category = {
  id: string;
  name: string;
  slug: string;
  display_order: number;
  is_active: boolean;
};

const slugify = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const CategoriesAdmin = () => {
  const { toast } = useToast();
  const [items, setItems] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const [form, setForm] = useState({ name: "", slug: "", display_order: 0, is_active: true });

  const load = async () => {
    setLoading(true);
    const { data } = await (supabase as any).from("news_categories").select("*").order("display_order", { ascending: true });
    setItems(data ?? []);
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const reset = () => {
    setEditing(null);
    setForm({ name: "", slug: "", display_order: (items[items.length - 1]?.display_order ?? 0) + 10, is_active: true });
  };

  const openEdit = (c: Category) => {
    setEditing(c);
    setForm({ name: c.name, slug: c.slug, display_order: c.display_order, is_active: c.is_active });
    setOpen(true);
  };

  const save = async () => {
    const payload = {
      name: form.name,
      slug: form.slug || slugify(form.name),
      display_order: Number(form.display_order) || 0,
      is_active: form.is_active,
    };
    const { error } = editing
      ? await (supabase as any).from("news_categories").update(payload).eq("id", editing.id)
      : await (supabase as any).from("news_categories").insert(payload);
    if (error) return toast({ title: "Erreur", description: error.message, variant: "destructive" });
    toast({ title: editing ? "Catégorie modifiée" : "Catégorie créée" });
    setOpen(false); reset(); load();
  };

  const remove = async (id: string) => {
    if (!confirm("Supprimer cette catégorie ?")) return;
    const { error } = await (supabase as any).from("news_categories").delete().eq("id", id);
    if (error) return toast({ title: "Erreur", description: error.message, variant: "destructive" });
    load();
  };

  const toggleActive = async (c: Category) => {
    await (supabase as any).from("news_categories").update({ is_active: !c.is_active }).eq("id", c.id);
    load();
  };

  return (
    <AdminSection
      title="Catégories"
      description="Catégories utilisées par les filtres du Centre Média"
      loading={loading}
      action={
        <Dialog open={open} onOpenChange={(v) => { setOpen(v); if (!v) reset(); }}>
          <DialogTrigger asChild><Button size="sm"><Plus className="w-4 h-4 mr-1" /> Nouvelle catégorie</Button></DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader><DialogTitle>{editing ? "Modifier" : "Nouvelle"} catégorie</DialogTitle></DialogHeader>
            <div className="space-y-3">
              <div><Label>Nom</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
              <div><Label>Identifiant (auto si vide)</Label><Input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} /></div>
              <div><Label>Ordre d'affichage</Label><Input type="number" value={form.display_order} onChange={(e) => setForm({ ...form, display_order: Number(e.target.value) })} /></div>
              <div className="flex items-center gap-2"><Switch checked={form.is_active} onCheckedChange={(v) => setForm({ ...form, is_active: v })} /><Label>Active (visible dans les filtres)</Label></div>
              <Button className="w-full" onClick={save}>Enregistrer</Button>
            </div>
          </DialogContent>
        </Dialog>
      }
    >
      {items.length === 0 ? (
        <p className="text-sm text-muted-foreground text-center py-6">Aucune catégorie.</p>
      ) : (
        <div className="divide-y divide-border">
          {items.map((c) => (
            <div key={c.id} className="py-3 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="font-medium truncate">{c.name}</p>
                <p className="text-xs text-muted-foreground">#{c.display_order} · {c.slug}</p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <div className="flex items-center gap-2">
                  <Switch checked={c.is_active} onCheckedChange={() => toggleActive(c)} />
                  <span className="text-xs text-muted-foreground hidden sm:inline">{c.is_active ? "Active" : "Masquée"}</span>
                </div>
                <Button size="icon" variant="ghost" onClick={() => openEdit(c)}><Pencil className="w-4 h-4" /></Button>
                <Button size="icon" variant="ghost" onClick={() => remove(c.id)}><Trash2 className="w-4 h-4 text-destructive" /></Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </AdminSection>
  );
};
