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
  pdf_url: string | null;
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

/** Récupère un post de l'Archevêque par slug + voisins (précédent/suivant) de même catégorie. */
export const useArchbishopPost = (slug?: string) => {
  const [post, setPost] = useState<ArchbishopPost | null>(null);
  const [prev, setPrev] = useState<ArchbishopPost | null>(null);
  const [next, setNext] = useState<ArchbishopPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) {
      setLoading(false);
      return;
    }
    let cancel = false;
    (async () => {
      setLoading(true);
      const { data: current } = await (supabase as any)
        .from("archbishop_posts")
        .select("*")
        .eq("slug", slug)
        .maybeSingle();
      if (cancel) return;

      const cur = (current as ArchbishopPost) ?? null;
      setPost(cur);

      if (cur) {
        const nowIso = new Date().toISOString();
        const { data: siblings } = await (supabase as any)
          .from("archbishop_posts")
          .select("*")
          .eq("category", cur.category)
          .eq("status", "published")
          .lte("published_at", nowIso)
          .order("display_date", { ascending: false, nullsFirst: false });
        if (cancel) return;
        const list = (siblings as ArchbishopPost[]) ?? [];
        const idx = list.findIndex((p) => p.slug === cur.slug);
        setPrev(idx > 0 ? list[idx - 1] : null);
        setNext(idx >= 0 && idx < list.length - 1 ? list[idx + 1] : null);
      } else {
        setPrev(null);
        setNext(null);
      }
      setLoading(false);
    })();
    return () => {
      cancel = true;
    };
  }, [slug]);

  return { post, prev, next, loading };
};

/** Libellés lisibles des catégories du Coin de l'Archevêque. */
export const ARCHBISHOP_CATEGORY_LABELS: Record<ArchbishopCategory, string> = {
  agenda: "Agenda",
  catecheses: "Catéchèses",
  homelies: "Homélies",
  decrets: "Décrets",
  publications: "Publications",
  messages: "Messages pastoraux",
};
