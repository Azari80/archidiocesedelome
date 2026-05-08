import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export type ArchbishopCategory =
  | "agenda"
  | "catecheses"
  | "homelies"
  | "decrets"
  | "publications"
  | "messages";

export type ArchbishopPost = {
  id: string;
  category: ArchbishopCategory;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string | null;
  cover_image_url: string | null;
  display_date: string | null;
  status: string;
  published_at: string | null;
};

export const useArchbishopPosts = (category?: ArchbishopCategory) => {
  const [posts, setPosts] = useState<ArchbishopPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancel = false;
    (async () => {
      setLoading(true);
      const nowIso = new Date().toISOString();
      let q = (supabase as any)
        .from("archbishop_posts")
        .select("*")
        .eq("status", "published")
        .lte("published_at", nowIso)
        .order("display_date", { ascending: false, nullsFirst: false });
      if (category) q = q.eq("category", category);
      const { data } = await q;
      if (!cancel) {
        setPosts((data as ArchbishopPost[]) ?? []);
        setLoading(false);
      }
    })();
    return () => {
      cancel = true;
    };
  }, [category]);

  return { posts, loading };
};
