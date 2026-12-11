import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import { ArrowRight, Search, Newspaper, ChevronLeft, ChevronRight, Pin, Star } from "lucide-react";
import { useArticles, useFeaturedArticles } from "@/hooks/useArticles";
import { useCategories, normalizeCat } from "@/hooks/useCategories";

const PAGE_SIZE = 9;

const CentreMediaPage = () => {
  const { articles, loading } = useArticles();
  const { articles: featuredList } = useFeaturedArticles(1);
  const { categories } = useCategories();
  const [active, setActive] = useState<string>("all");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);

  const featured = featuredList[0];
  const showFeatured = active === "all" && !q.trim() && Boolean(featured);


  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return articles
      .filter((a) => {
        if (showFeatured && featured && a.slug === featured.slug) return false;
        if (active !== "all" && normalizeCat(a.category) !== active) return false;
        if (term) {
          const hay = `${a.title} ${a.excerpt} ${a.category} ${a.body?.join(" ") ?? ""}`.toLowerCase();
          if (!hay.includes(term)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (Boolean(a.isPinned) !== Boolean(b.isPinned)) return a.isPinned ? -1 : 1;
        return (b.publishedAt ?? "").localeCompare(a.publishedAt ?? "");
      });
  }, [articles, active, q, showFeatured, featured]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const resetTo = (cb: () => void) => {
    cb();
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="Centre Média – Archidiocèse de Lomé"
        description="La salle de presse diocésaine : actualités, communiqués, homélies, enseignements, nominations et archives de l'Archidiocèse de Lomé."
      />
      <Navbar />

      {/* Header */}
      <section className="relative pt-32 md:pt-36 pb-12 md:pb-16 px-4 bg-navy-dark text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold-light/40 bg-gold/10 text-gold-light text-xs font-semibold tracking-[0.2em] uppercase">
            <Newspaper className="w-3.5 h-3.5" /> Salle de presse diocésaine
          </span>
          <h1 className="mt-5 text-3xl md:text-5xl font-serif font-bold mb-4">Centre Média</h1>
          <p className="text-primary-foreground/75 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
            Toute l'actualité de l'Archidiocèse de Lomé : communiqués, homélies, enseignements,
            nominations, vie des paroisses et archives historiques.
          </p>
          <div className="w-16 h-0.5 gold-gradient mx-auto mt-6" />
        </div>
      </section>

      {/* Actualité vedette */}
      {showFeatured && featured && (
        <section className="pt-10 md:pt-14 px-4 bg-ivory">
          <div className="max-w-6xl mx-auto">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 mb-5 rounded-full border border-gold-light/40 bg-gold/10 text-gold-dark text-xs font-semibold tracking-[0.2em] uppercase">
              <Star className="w-3.5 h-3.5" fill="currentColor" /> Actualité vedette
            </span>
            <article className="grid md:grid-cols-2 gap-0 rounded-2xl overflow-hidden border border-gold-light/30 bg-card shadow-lg group">
              <Link to={`/actualites/${featured.slug}`} className="block overflow-hidden h-60 md:h-full min-h-[280px] bg-ivory">
                {featured.image ? (
                  <img
                    src={featured.image}
                    alt={featured.title}
                    loading="lazy" decoding="async"
                    style={{ objectPosition: featured.slideObjectPosition ?? "center center" }}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full grid place-items-center text-muted-foreground text-sm">
                    Archidiocèse de Lomé
                  </div>
                )}
              </Link>
              <div className="p-7 md:p-10 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-3 flex-wrap">
                  <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-gold/15 text-gold-dark">
                    {featured.category}
                  </span>
                  {featured.date && <span className="text-xs text-muted-foreground">{featured.date}</span>}
                </div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-4 leading-tight group-hover:text-gold-dark transition-colors">
                  {featured.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6 line-clamp-4">
                  {featured.excerpt}
                </p>
                <Link
                  to={`/actualites/${featured.slug}`}
                  className="self-start inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-navy-dark text-primary-foreground font-semibold text-sm hover:bg-navy transition-colors"
                >
                  Lire l'article <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          </div>
        </section>
      )}

      {/* Filtres + recherche */}
      <section className="py-8 md:py-12 px-4 bg-ivory">
        <div className="max-w-6xl mx-auto">
          <div className="relative max-w-xl mx-auto mb-6">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              value={q}
              onChange={(e) => resetTo(() => setQ(e.target.value))}
              placeholder="Rechercher une actualité, une homélie, un communiqué…"
              className="w-full pl-10 pr-3 h-12 rounded-lg border border-input bg-card text-sm shadow-sm"
              aria-label="Rechercher"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-10">
            <button
              onClick={() => resetTo(() => setActive("all"))}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                active === "all"
                  ? "bg-navy-dark text-primary-foreground"
                  : "bg-card border border-border text-foreground hover:border-gold-light"
              }`}
            >
              Tous
            </button>
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => resetTo(() => setActive(c.slug))}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  active === c.slug
                    ? "bg-navy-dark text-primary-foreground"
                    : "bg-card border border-border text-foreground hover:border-gold-light"
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>

          {/* Grille */}
          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="rounded-xl bg-card border border-border overflow-hidden">
                  <div className="h-52 bg-muted animate-pulse" />
                  <div className="p-6 space-y-3">
                    <div className="h-4 w-24 bg-muted rounded animate-pulse" />
                    <div className="h-5 w-full bg-muted rounded animate-pulse" />
                    <div className="h-16 w-full bg-muted rounded animate-pulse" />
                  </div>
                </div>
              ))}
            </div>
          ) : pageItems.length === 0 ? (
            <p className="text-center text-muted-foreground py-16">
              Aucun contenu ne correspond à votre recherche.
            </p>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pageItems.map((item) => (
                <article
                  key={item.slug}
                  className="rounded-xl bg-card border border-border overflow-hidden card-hover group flex flex-col"
                >
                  <Link to={`/actualites/${item.slug}`} className="block overflow-hidden h-52 bg-ivory relative">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy" decoding="async"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full grid place-items-center text-muted-foreground text-sm">
                        Archidiocèse de Lomé
                      </div>
                    )}
                    {item.isPinned && (
                      <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2 py-1 rounded-full bg-navy-dark/80 text-primary-foreground text-[0.65rem] font-semibold uppercase tracking-wide">
                        <Pin className="w-3 h-3" /> Épinglé
                      </span>
                    )}
                  </Link>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-2 mb-3 flex-wrap">
                      <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-gold/15 text-gold-dark">
                        {item.category}
                      </span>
                      {item.date && <span className="text-xs text-muted-foreground">{item.date}</span>}
                    </div>
                    <h3 className="font-serif font-semibold text-foreground mb-2 group-hover:text-gold-dark transition-colors line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1 line-clamp-3">
                      {item.excerpt}
                    </p>
                    <Link
                      to={`/actualites/${item.slug}`}
                      className="self-start inline-flex items-center gap-1 text-sm font-medium text-navy-dark border border-gold-light/40 shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 rounded-lg px-4 py-2 [background:linear-gradient(135deg,hsl(var(--gold))_0%,hsl(var(--gold-light))_50%,hsl(var(--gold))_100%)]"
                    >
                      Lire l'article <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-12">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={safePage === 1}
                className="w-10 h-10 grid place-items-center rounded-lg border border-border bg-card disabled:opacity-40 hover:border-gold-light transition-colors"
                aria-label="Page précédente"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={`w-10 h-10 grid place-items-center rounded-lg text-sm font-medium transition-colors ${
                    safePage === i + 1
                      ? "bg-navy-dark text-primary-foreground"
                      : "border border-border bg-card hover:border-gold-light"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={safePage === totalPages}
                className="w-10 h-10 grid place-items-center rounded-lg border border-border bg-card disabled:opacity-40 hover:border-gold-light transition-colors"
                aria-label="Page suivante"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CentreMediaPage;
