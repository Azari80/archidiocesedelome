import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export type EtapeStatus = "upcoming" | "in_progress" | "done";

export type TempsFort = {
  id: string;
  time_label: string | null;
  title: string;
  description: string | null;
  status: EtapeStatus;
  display_order: number;
};

export const useTempsForts = () => {
  const [etapes, setEtapes] = useState<TempsFort[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancel = false;
    (async () => {
      const { data, error } = await (supabase as any)
        .from("prise_possession_etapes")
        .select("*")
        .order("display_order", { ascending: true });
      if (error) console.error("Erreur chargement temps forts:", error.message);
      if (!cancel) {
        setEtapes((data as TempsFort[]) ?? []);
        setLoading(false);
      }
    })();
    return () => { cancel = true; };
  }, []);

  return { etapes, loading };
};
