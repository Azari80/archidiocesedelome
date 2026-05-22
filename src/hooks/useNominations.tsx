import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export type Nomination = {
  id: string;
  year: number;
  decree_number: string | null;
  title: string;
  excerpt: string | null;
  content: string | null;
  cover_image_url: string | null;
  pdf_url: string | null;
  category: string | null;
  status: string;
  published_at: string | null;
  created_at: string;
};

export const useNominations = () => {
  const [items, setItems] = useState<Nomination[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancel = false;
    (async () => {
      const nowIso = new Date().toISOString();
      const { data } = await (supabase as any)
        .from("nominations")
        .select("*")
        .eq("status", "published")
        .or(`published_at.is.null,published_at.lte.${nowIso}`)
        .order("year", { ascending: false })
        .order("published_at", { ascending: false, nullsFirst: false });
      if (!cancel) {
        setItems((data as Nomination[]) ?? []);
        setLoading(false);
      }
    })();
    return () => {
      cancel = true;
    };
  }, []);

  return { items, loading };
};
