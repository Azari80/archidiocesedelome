import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export type NewsCategory = {
  id: string;
  name: string;
  slug: string;
  display_order: number;
  is_active: boolean;
};

/** Catégories administrables servant aux filtres du Centre Média. */
export const useCategories = (activeOnly = true) => {
  const [categories, setCategories] = useState<NewsCategory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancel = false;
    (async () => {
      setLoading(true);
      let q = (supabase as any)
        .from("news_categories")
        .select("*")
        .order("display_order", { ascending: true });
      if (activeOnly) q = q.eq("is_active", true);
      const { data } = await q;
      if (!cancel) {
        setCategories((data as NewsCategory[]) ?? []);
        setLoading(false);
      }
    })();
    return () => {
      cancel = true;
    };
  }, [activeOnly]);

  return { categories, loading };
};

/** Normalise une chaîne pour comparer catégories (sans accents, minuscule). */
export const normalizeCat = (s: string | null | undefined) =>
  (s ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
