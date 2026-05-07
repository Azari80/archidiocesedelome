import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { articles as fallbackArticles, type Article } from "@/data/articles";

type DbArticle = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  content: string;
  cover_image_url: string | null;
  category: string | null;
  status: string;
  published_at: string | null;
  created_at: string;
};

const formatDate = (iso: string | null) => {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  } catch {
    return iso;
  }
};

const toArticle = (row: DbArticle): Article => ({
  slug: row.slug,
  image: row.cover_image_url || "",
  badge: row.category || "Actualité",
  category: row.category || "Actualité",
  title: row.title,
  excerpt: row.excerpt || "",
  date: formatDate(row.published_at || row.created_at),
  cta: "Lire",
  body: (row.content || "").split(/\n\s*\n/).filter(Boolean),
});

export const useArticles = (limit?: number) => {
  const [articles, setArticles] = useState<Article[]>(fallbackArticles.slice(0, limit ?? fallbackArticles.length));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      let query = supabase
        .from("articles")
        .select("*")
        .eq("status", "published")
        .lte("published_at", new Date().toISOString())
        .order("published_at", { ascending: false, nullsFirst: false })
        .order("created_at", { ascending: false });
      if (limit) query = query.limit(limit);

      const { data, error } = await query;
      if (cancelled) return;

      if (!error && data && data.length > 0) {
        setArticles(data.map(toArticle));
      }
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [limit]);

  return { articles, loading };
};

export const useArticleBySlug = (slug: string | undefined) => {
  const [article, setArticle] = useState<Article | undefined>(
    slug ? fallbackArticles.find((a) => a.slug === slug) : undefined
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    (async () => {
      const { data, error } = await supabase
        .from("articles")
        .select("*")
        .eq("slug", slug)
        .eq("status", "published")
        .maybeSingle();
      if (cancelled) return;
      if (!error && data) {
        setArticle(toArticle(data as DbArticle));
      }
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  return { article, loading };
};
