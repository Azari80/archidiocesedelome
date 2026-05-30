import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { AdminSection } from "./AdminSection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Plus, Trash2, ArrowUp, ArrowDown, Save } from "lucide-react";

type Etape = {
  id: string;
  time_label: string | null;
  title: string;
  description: string | null;
  status: string;
  display_order: number;
};

const STATUS_OPTIONS = [
  { value: "upcoming", label: "À venir" },
  { value: "in_progress", label: "En cours" },
  { value: "done", label: "Terminé" },
];

export const TempsFortsAdmin = () => {
  const { toast } = useToast();
  const [etapes, setEtapes] = useState<Etape[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    const { data } = await (supabase as any)
      .from("prise_possession_etapes")
      .select("*")
      .order("display_order", { ascending: true });
    setEtapes((data as Etape[]) ?? []);
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const update = (id: string, patch: Partial<Etape>) =>
    setEtapes((prev) => prev.map((e) => (e.id === id ? { ...e, ...patch } : e)));

  const save = async (e: Etape) => {
    setSaving(true);
    const { error } = await (supabase as any)
      .from("prise_possession_etapes")
      .update({
        time_label: e.time_label || null,
        title: e.title,
        description: e.description || null,
        status: e.status,
      })
      .eq("id", e.id);
    setSaving(false);
    if (error) return toast({ title: "Erreur", description: error.message, variant: "destructive" });
    toast({ title: "Étape enregistrée" });
  };

  const add = async () => {
    const maxOrder = etapes.reduce((m, e) => Math.max(m, e.display_order), 0);
    const { error } = await (supabase as any)
      .from("prise_possession_etapes")
      .insert({ title: "Nouvelle étape", status: "upcoming", display_order: maxOrder + 1 });
    if (error) return toast({ title: "Erreur", description: error.message, variant: "destructive" });
    load();
  };

  const move = async (id: string, dir: -1 | 1) => {
    const i = etapes.findIndex((e) => e.id === id);
    const j = i + dir;
    if (i < 0 || j < 0 || j >= etapes.length) return;
    const a = etapes[i], b = etapes[j];
    await (supabase as any).from("prise_possession_etapes").update({ display_order: b.display_order }).eq("id", a.id);
    await (supabase as any).from("prise_possession_etapes").update({ display_order: a.display_order }).eq("id", b.id);
    load();
  };

  const remove = async (id: string) => {
    if (!confirm("Supprimer cette étape ?")) return;
    const { error } = await (supabase as any).from("prise_possession_etapes").delete().eq("id", id);
    if (error) return toast({ title: "Erreur", description: error.message, variant: "destructive" });
    load();
  };

  return (
    <AdminSection
      title="Temps forts de la journée"
      description="Déroulé de la prise de possession canonique — modifiez l'heure, le titre, la description et le statut de chaque étape."
      loading={loading}
      action={
        <Button size="sm" onClick={add}>
          <Plus className="w-4 h-4 mr-1" /> Ajouter une étape
        </Button>
      }
    >
      {etapes.length === 0 ? (
        <p className="text-sm text-muted-foreground text-center py-8">Aucune étape. Ajoutez le déroulé de la journée.</p>
      ) : (
        <div className="space-y-4">
          {etapes.map((e, i) => (
            <div key={e.id} className="rounded-lg border border-border bg-card p-3 space-y-2">
              <div className="grid grid-cols-1 sm:grid-cols-[120px_1fr_160px] gap-2">
                <Input
                  placeholder="Heure (ex. 09h00)"
                  value={e.time_label ?? ""}
                  onChange={(ev) => update(e.id, { time_label: ev.target.value })}
                />
                <Input
                  placeholder="Titre"
                  value={e.title}
                  onChange={(ev) => update(e.id, { title: ev.target.value })}
                />
                <Select value={e.status} onValueChange={(v) => update(e.id, { status: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {STATUS_OPTIONS.map((o) => (
                      <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Textarea
                placeholder="Description"
                rows={2}
                value={e.description ?? ""}
                onChange={(ev) => update(e.id, { description: ev.target.value })}
              />
              <div className="flex flex-wrap gap-1.5">
                <Button size="sm" variant="outline" onClick={() => save(e)} disabled={saving}>
                  <Save className="w-3.5 h-3.5 mr-1" /> Enregistrer
                </Button>
                <Button size="sm" variant="ghost" onClick={() => move(e.id, -1)} disabled={i === 0}><ArrowUp className="w-3.5 h-3.5" /></Button>
                <Button size="sm" variant="ghost" onClick={() => move(e.id, 1)} disabled={i === etapes.length - 1}><ArrowDown className="w-3.5 h-3.5" /></Button>
                <Button size="sm" variant="ghost" onClick={() => remove(e.id)}><Trash2 className="w-3.5 h-3.5 text-destructive" /></Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </AdminSection>
  );
};
