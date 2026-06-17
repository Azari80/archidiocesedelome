import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export type ParoisseRow = {
  id: string;
  name: string;
  slug: string;
  type: string;
  doyenne_id: string | null;
  doyenne_name: string;
  patron: string | null;
  address: string | null;
  city: string | null;
  phone: string | null;
  email: string | null;
  latitude: number | null;
  longitude: number | null;
  google_maps_url: string | null;
  image_url: string | null;
  description: string | null;
  messes_semaine: string | null;
  messes_samedi: string | null;
  messes_dimanche: string | null;
  adoration: string | null;
  langues_messes: string | null;
  facebook: string | null;
  youtube: string | null;
  tiktok: string | null;
  instagram: string | null;
  whatsapp: string | null;
  site_web: string | null;
};

export type ClergyRow = {
  id: string;
  paroisse_id: string;
  full_name: string;
  role: string;
};

export type HoraireRow = {
  id: string;
  paroisse_id: string;
  day_of_week: string;
  time_start: string | null;
  time_end: string | null;
  type: string;
  language: string | null;
  notes: string | null;
};

const PAROISSE_SELECT = `
  id,
  name,
  slug,
  type,
  doyenne_id,
  patron,
  address,
  city,
  phone,
  email,
  latitude,
  longitude,
  google_maps_url,
  image_url,
  description,
  messes_semaine,
  messes_samedi,
  messes_dimanche,
  adoration,
  langues_messes,
  facebook,
  youtube,
  tiktok,
  instagram,
  whatsapp,
  site_web
`;

export const useParoissesData = () => {
  const [doyennes, setDoyennes] = useState<{ id: string; name: string }[]>([]);
  const [paroisses, setParoisses] = useState<ParoisseRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const [{ data: doyenneData }, { data: paroisseData }] = await Promise.all([
        supabase.from("doyennes").select("id, name, display_order").order("display_order"),
        supabase.from("paroisses").select(PAROISSE_SELECT).eq("status", "published").order("name"),
      ]);

      if (cancelled) return;

      const doyenneList = (doyenneData ?? []).map((d: any) => ({ id: d.id, name: d.name }));
      const doyenneMap = new Map(doyenneList.map((d) => [d.id, d.name]));

      setDoyennes(doyenneList);
      setParoisses(
        (paroisseData ?? []).map((p: any) => ({
          ...p,
          doyenne_name: p.doyenne_id ? doyenneMap.get(p.doyenne_id) ?? "Sans doyenné" : "Sans doyenné",
        }))
      );
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return { doyennes, paroisses, loading };
};

export const useParoisseDetail = (paroisseId: string | null) => {
  const [clergy, setClergy] = useState<ClergyRow[]>([]);
  const [horaires, setHoraires] = useState<HoraireRow[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!paroisseId) {
      setClergy([]);
      setHoraires([]);
      return;
    }
    let cancelled = false;
    setLoading(true);
    (async () => {
      const [{ data: clergyData }, { data: horaireData }] = await Promise.all([
        supabase
          .from("paroisse_clergy")
          .select("*")
          .eq("paroisse_id", paroisseId)
          .order("display_order"),
        supabase
          .from("paroisse_horaires")
          .select("*")
          .eq("paroisse_id", paroisseId)
          .order("display_order"),
      ]);
      if (cancelled) return;
      setClergy((clergyData as any) ?? []);
      setHoraires((horaireData as any) ?? []);
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [paroisseId]);

  return { clergy, horaires, loading };
};
