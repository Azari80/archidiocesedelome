import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { AdminSection } from "./AdminSection";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { ImageOff, Images } from "lucide-react";

const SETTING_KEY = "photos_published";

export const PhotosVisibilityAdmin = () => {
  const { toast } = useToast();
  const [published, setPublished] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    (async () => {
      const { data } = await (supabase as any)
        .from("site_settings")
        .select("bool_value")
        .eq("key", SETTING_KEY)
        .maybeSingle();
      setPublished(Boolean(data?.bool_value));
      setLoading(false);
    })();
  }, []);

  const toggle = async (value: boolean) => {
    setSaving(true);
    const { error } = await (supabase as any)
      .from("site_settings")
      .upsert({ key: SETTING_KEY, bool_value: value, updated_at: new Date().toISOString() });
    setSaving(false);
    if (error) {
      return toast({ title: "Erreur", description: error.message, variant: "destructive" });
    }
    setPublished(value);
    toast({
      title: value ? "Photographies activées" : "Photographies masquées",
      description: value
        ? "Les photos officielles de Mgr Gaglo sont maintenant affichées."
        : "Les armoiries épiscopales sont affichées à la place des photos.",
    });
  };

  return (
    <AdminSection
      title="Affichage des photographies"
      description="Activez cette option pour publier les photographies officielles de Mgr Isaac Jogues Gaglo. Lorsqu'elle est désactivée, les armoiries épiscopales sont affichées temporairement à leur place (page Archevêque et page Prise de possession canonique). Aucune donnée n'est supprimée."
      loading={loading}
    >
      <div className="flex items-center justify-between gap-4 rounded-lg border border-border bg-card p-4">
        <div className="flex items-start gap-3">
          <div className={`mt-0.5 ${published ? "text-gold-dark" : "text-muted-foreground"}`}>
            {published ? <Images className="w-5 h-5" /> : <ImageOff className="w-5 h-5" />}
          </div>
          <div>
            <p className="font-medium text-navy-dark">
              {published ? "Photographies officielles affichées" : "Armoiries affichées (photos masquées)"}
            </p>
            <p className="text-sm text-muted-foreground">
              {published
                ? "Le site affiche les photos de Mgr Gaglo."
                : "Le site affiche les armoiries en attendant la publication des photos."}
            </p>
          </div>
        </div>
        <Switch checked={published} disabled={saving} onCheckedChange={toggle} />
      </div>
    </AdminSection>
  );
};
