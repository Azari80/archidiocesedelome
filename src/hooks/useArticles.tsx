import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { articles as fallbackArticles, type Article } from "@/data/articles";

type DbArticle = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  content?: string;
  cover_image_url: string | null;
  category: string | null;
  status: string;
  published_at: string | null;
  created_at: string;
  is_featured?: boolean;
  is_pinned?: boolean;
  featured_order?: number;
  show_in_slider?: boolean;
  slider_order?: number;
  article_type?: string | null;
  pull_quote?: string | null;
  caption?: string | null;
  pdf_url?: string | null;
  video_url?: string | null;
  gallery_urls?: unknown;
  slider_position?: string | null;
};

const toGallery = (g: unknown): string[] | undefined => {
  const arr = Array.isArray(g) ? g.filter((x): x is string => typeof x === "string") : [];
  return arr.length ? arr : undefined;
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
  publishedAt: row.published_at || row.created_at,
  cta: "Lire l'article",
  isFeatured: Boolean(row.is_featured),
  isPinned: Boolean(row.is_pinned),
  featuredOrder: row.featured_order ?? 0,
  showInSlider: Boolean(row.show_in_slider),
  sliderOrder: row.slider_order ?? 0,
  articleType: row.article_type ?? undefined,
  pullQuote: row.pull_quote ?? undefined,
  caption: row.caption ?? undefined,
  pdfUrl: row.pdf_url ?? undefined,
  videoUrl: row.video_url ?? undefined,
  gallery: toGallery(row.gallery_urls),
  slideObjectPosition: row.slider_position || undefined,
  content: row.content || "",
  body: (row.content || "").split(/\n\s*\n/).filter(Boolean),
});

// La recherche du Centre Média nécessite le corps des articles. Les cartes seules peuvent s'en passer.
const CARD_FIELDS = "id,slug,title,excerpt,cover_image_url,category,status,published_at,created_at,slider_position,article_type";

export const useArticles = (limit?: number) => {
  const [articles, setArticles] = useState<Article[]>(fallbackArticles.slice(0, limit ?? fallbackArticles.length));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const source = supabase.from("articles");
      let query = (limit ? source.select(CARD_FIELDS) : source.select("*"))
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

/** Articles mis « à la Une » pour la page d'accueil. Repli sur les plus récents. */
export const useFeaturedArticles = (limit = 6) => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      const nowIso = new Date().toISOString();
      // 1) Articles explicitement mis à la une
      const { data: featured } = await supabase
        .from("articles")
        .select(CARD_FIELDS)
        .eq("status", "published")
        .eq("is_featured", true)
        .lte("published_at", nowIso)
        .order("featured_order", { ascending: true })
        .order("published_at", { ascending: false, nullsFirst: false })
        .limit(limit);

      if (cancelled) return;

      if (featured && featured.length > 0) {
        setArticles(featured.map(toArticle));
        setLoading(false);
        return;
      }

      // 2) Repli : les plus récents publiés
      const { data: latest } = await supabase
        .from("articles")
        .select(CARD_FIELDS)
        .eq("status", "published")
        .lte("published_at", nowIso)
        .order("published_at", { ascending: false, nullsFirst: false })
        .limit(limit);

      if (cancelled) return;

      if (latest && latest.length > 0) {
        setArticles(latest.map(toArticle));
      } else {
        setArticles(fallbackArticles.slice(0, limit));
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
      setLoading(true);
      setArticle(fallbackArticles.find((a) => a.slug === slug));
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

/** Articles à afficher dans le slider principal (cochés « Afficher dans le slider »). */
export const useSliderArticles = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { data } = await supabase
        .from("articles")
        .select("*")
        .eq("status", "published")
        .eq("show_in_slider", true)
        .lte("published_at", new Date().toISOString())
        .order("slider_order", { ascending: true })
        .order("published_at", { ascending: false, nullsFirst: false });
      if (cancelled) return;
      setArticles((data ?? []).map((r) => toArticle(r as DbArticle)));
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return { articles, loading };
};
