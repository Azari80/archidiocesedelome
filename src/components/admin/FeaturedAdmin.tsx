import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { AdminSection } from "./AdminSection";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { Star, Pin } from "lucide-react";

type Article = {
  id: string;
  title: string;
  slug: string;
  category: string | null;
  cover_image_url: string | null;
  status: string;
  is_featured: boolean;
  is_pinned: boolean;
  featured_order: number;
};

export const FeaturedAdmin = () => {
  const { toast } = useToast();
  const [items, setItems] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const { data } = await supabase
      .from("articles")
      .select("id,title,slug,category,cover_image_url,status,is_featured,is_pinned,featured_order")
      .order("is_featured", { ascending: false })
      .order("featured_order", { ascending: true })
      .order("created_at", { ascending: false });
    setItems((data as Article[]) ?? []);
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const patch = async (id: string, fields: Partial<Article>) => {
    setItems((prev) => prev.map((a) => (a.id === id ? { ...a, ...fields } : a)));
    const { error } = await supabase.from("articles").update(fields).eq("id", id);
    if (error) {
      toast({ title: "Erreur", description: error.message, variant: "destructive" });
      load();
    }
  };

  const featuredCount = items.filter((a) => a.is_featured).length;

  return (
    <AdminSection
      title="À la Une"
      description="Priorité des cartes Actualités sous le carrousel. Les articles et photos déjà à la une sont écartés."
      loading={loading}
    >
      <p className="text-sm text-muted-foreground mb-4">
        {featuredCount} article{featuredCount > 1 ? "s" : ""} à la Une. Trois cartes au maximum. L'ordre suit le numéro indiqué (plus petit = en premier).
      </p>
      {items.length === 0 ? (
        <p className="text-sm text-muted-foreground text-center py-6">Aucun article. Créez d'abord des actualités.</p>
      ) : (
        <div className="divide-y divide-border">
          {items.map((a) => (
            <div key={a.id} className="py-3 flex items-center justify-between gap-3">
              <div className="min-w-0 flex items-center gap-3">
                {a.cover_image_url && <img src={a.cover_image_url} alt="" className="w-12 h-12 rounded object-cover shrink-0" />}
                <div className="min-w-0">
                  <p className="font-medium truncate">{a.title}</p>
                  <p className="text-xs text-muted-foreground truncate">{a.category || "—"} · {a.status}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 shrink-0">
                {a.is_featured && (
                  <div className="flex items-center gap-1">
                    <span className="text-xs text-muted-foreground hidden sm:inline">Ordre</span>
                    <Input
                      type="number"
                      value={a.featured_order}
                      onChange={(e) => patch(a.id, { featured_order: Number(e.target.value) })}
                      className="w-16 h-8"
                    />
                  </div>
                )}
                <button
                  onClick={() => patch(a.id, { is_pinned: !a.is_pinned })}
                  title="Épingler"
                  className={`p-2 rounded-md transition-colors ${a.is_pinned ? "bg-navy-dark text-primary-foreground" : "text-muted-foreground hover:bg-muted"}`}
                >
                  <Pin className="w-4 h-4" />
                </button>
                <div className="flex items-center gap-2">
                  <Star className={`w-4 h-4 ${a.is_featured ? "text-gold-dark" : "text-muted-foreground"}`} fill={a.is_featured ? "currentColor" : "none"} />
                  <Switch checked={a.is_featured} onCheckedChange={(v) => patch(a.id, { is_featured: v })} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </AdminSection>
  );
};
