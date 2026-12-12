import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useHomeLatestArticles } from "@/hooks/useHomeArticles";

const NewsSection = () => {
  const { articles: newsItems } = useHomeLatestArticles(3);
  return (
    <section className="py-16 md:py-24 px-4 bg-ivory" id="actualites">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-4xl font-serif font-bold text-foreground mb-3">
            Actualités
          </h2>
          <p className="text-muted-foreground">Les dernières nouvelles de l'Archidiocèse</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {newsItems.map((item) => (
            <article
              key={item.slug}
              className="rounded-xl bg-card border border-border overflow-hidden card-hover group flex flex-col"
            >
              <Link to={`/actualites/${item.slug}`} className="block overflow-hidden h-52">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy" decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </Link>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-gold/15 text-gold-dark">
                    {item.category}
                  </span>
                  <span className="text-xs text-muted-foreground">{item.date}</span>
                </div>
                <h3 className="font-serif font-semibold text-foreground mb-2 group-hover:text-gold-dark transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                  {item.excerpt}
                </p>
                <Link
                  to={`/actualites/${item.slug}`}
                  className="self-start inline-flex items-center gap-1 text-sm font-medium text-navy-dark border border-gold-light/40 shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 rounded-lg px-4 py-2 [background:linear-gradient(135deg,hsl(var(--gold))_0%,hsl(var(--gold-light))_50%,hsl(var(--gold))_100%)]"
                >
                  Lire <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>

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

export default NewsSection;
