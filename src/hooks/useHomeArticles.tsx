import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { articles as fallbackArticles, type Article } from "@/data/articles";

/**
 * Lecture unique et partagée des articles publiés pour la page d'accueil.
 * Les blocs (slider, À la Une, dernières actualités) dérivent leurs données
 * de ce cache commun — une seule requête Supabase par visite.
 */

const HOME_COLUMNS =
  "slug, title, excerpt, category, cover_image_url, published_at, created_at, is_featured, is_pinned, featured_order, show_in_slider, slider_order, slider_position";

type HomeRow = {
  slug: string;
  title: string;
  excerpt: string | null;
  category: string | null;
  cover_image_url: string | null;
  published_at: string | null;
  created_at: string;
  is_featured: boolean | null;
  is_pinned: boolean | null;
  featured_order: number | null;
  show_in_slider: boolean | null;
  slider_order: number | null;
  slider_position: string | null;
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

const toArticle = (row: HomeRow): Article => ({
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
  slideObjectPosition: row.slider_position || undefined,
  content: "",
  body: [],
});

const sel = (s: string): string => s;

const fetchHomeArticles = async (): Promise<Article[]> => {
  const { data, error } = await supabase
    .from("articles")
    .select(sel(HOME_COLUMNS))
    .eq("status", "published")
    .lte("published_at", new Date().toISOString())
    .order("published_at", { ascending: false, nullsFirst: false })
    .order("created_at", { ascending: false })
    .limit(60)
    .returns<HomeRow[]>();

  if (error) throw error;
  return (data ?? []).map(toArticle);
};

export const useHomeArticlesQuery = () =>
  useQuery({
    queryKey: ["home-articles"],
    queryFn: fetchHomeArticles,
    staleTime: 10 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

/** Articles du slider principal (mêmes filtres et ordre qu'avant). */
export const useHomeSliderArticles = () => {
  const { data, isLoading } = useHomeArticlesQuery();
  const articles = (data ?? [])
    .filter((a) => a.showInSlider)
    .sort((a, b) => (a.sliderOrder ?? 0) - (b.sliderOrder ?? 0));
  return { articles, loading: isLoading };
};

/** Articles « À la Une », avec repli sur les plus récents. */
export const useHomeFeaturedArticles = (limit = 6) => {
  const { data, isLoading } = useHomeArticlesQuery();
  const all = data ?? [];
  const featured = all
    .filter((a) => a.isFeatured)
    .sort((a, b) => (a.featuredOrder ?? 0) - (b.featuredOrder ?? 0))
    .slice(0, limit);

  const articles = featured.length
    ? featured
    : all.length
      ? all.slice(0, limit)
      : fallbackArticles.slice(0, limit);

  return { articles, loading: isLoading };
};

/** Dernières actualités publiées. */
export const useHomeLatestArticles = (limit = 3) => {
  const { data, isLoading } = useHomeArticlesQuery();
  const all = data ?? [];
  const articles = all.length ? all.slice(0, limit) : fallbackArticles.slice(0, limit);
  return { articles, loading: isLoading };
};
