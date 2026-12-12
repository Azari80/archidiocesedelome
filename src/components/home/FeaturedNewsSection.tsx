import { Link } from "react-router-dom";
import { ArrowRight, Star } from "lucide-react";
import { useHomeFeaturedArticles } from "@/hooks/useHomeArticles";

const FeaturedNewsSection = () => {
  const { articles, loading } = useHomeFeaturedArticles(6);

  return (
    <section className="py-16 md:py-24 px-4 bg-background" id="a-la-une" aria-labelledby="a-la-une-title">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold-light/40 bg-gold/10 text-gold-dark text-xs font-semibold tracking-[0.2em] uppercase">
            <Star className="w-3.5 h-3.5" fill="currentColor" /> À la Une
          </span>
          <h2 id="a-la-une-title" className="mt-4 text-2xl md:text-4xl font-serif font-bold text-foreground">
            À la Une de l'Archidiocèse
          </h2>
          <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
            Les temps forts et publications majeures de l'Archidiocèse de Lomé.
          </p>
          <div className="mx-auto mt-5 h-1 w-24 rounded-full gold-gradient" />
        </div>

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
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((item) => (
              <article
                key={item.slug}
                className="rounded-xl bg-card border border-border overflow-hidden card-hover group flex flex-col"
              >
                <Link to={`/actualites/${item.slug}`} className="block overflow-hidden h-52 bg-ivory">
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

        <div className="text-center mt-12">
          <Link
            to="/actualites"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-navy-dark text-primary-foreground font-semibold text-sm tracking-wide hover:bg-navy transition-colors shadow-lg"
          >
            Voir toutes les actualités
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedNewsSection;
