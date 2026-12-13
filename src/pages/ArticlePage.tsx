import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Calendar } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Seo, { socialImage } from "@/components/Seo";
import { useArticleBySlug, useArticles } from "@/hooks/useArticles";
import { renderRichText, youtubeId } from "@/lib/richText";
import NotFound from "./NotFound";

const ArticlePage = () => {
  const { slug } = useParams<{ slug: string }>();
  const { article, loading } = useArticleBySlug(slug);
  const { articles } = useArticles(4);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Chargement…</p>
      </div>
    );
  }

  if (!article) return <NotFound />;

  const others = articles.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title={article.title}
        description={article.excerpt}
        type="article"
        image={article.image}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.excerpt,
          datePublished: article.publishedAt && Number.isFinite(Date.parse(article.publishedAt))
            ? new Date(article.publishedAt).toISOString() : undefined,
          image: article.image ? socialImage(article.image) : undefined,
          mainEntityOfPage: "https://archidiocesedelome.tg/actualites/" + encodeURIComponent(article.slug),
          author: { "@type": "Organization", name: "Archidiocèse de Lomé" },
          publisher: {
            "@type": "Organization",
            name: "Archidiocèse de Lomé",
          },
        }}
      />
      <Navbar />
      <main id="contenu">


      {/* Hero */}
      <section className="relative pt-28 md:pt-32 lg:pt-36">
        <div className="relative h-[60vh] min-h-[420px] overflow-hidden bg-navy-dark">
          {/* Fond flouté : préserve l'effet hero plein cadre */}
          <div
            className="absolute inset-0 bg-center bg-cover scale-110 blur-2xl opacity-60"
            style={{ backgroundImage: `url(${article.image})` }}
            aria-hidden
          />
          {/* Image complète : visages entièrement visibles, sans recadrage agressif */}
          <img
            src={article.image}
            alt={article.title}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            sizes="100vw"
            style={{ objectPosition: article.slideObjectPosition ?? "center center" }}
            className="absolute inset-0 w-full h-full object-contain"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/40 to-navy-dark/10" />
          <div className="absolute inset-0 flex items-end">
            <div className="max-w-4xl mx-auto px-4 sm:px-8 pb-10 md:pb-16 w-full">
              <Link
                to="/#actualites"
                className="inline-flex items-center gap-2 text-gold-light hover:text-gold text-sm mb-5"
              >
                <ArrowLeft className="w-4 h-4" /> Retour aux actualités
              </Link>
              <span className="inline-block mb-4 px-3 py-1 rounded-full border border-gold-light/40 bg-gold/10 text-gold-light text-xs font-semibold tracking-[0.2em] uppercase">
                {article.badge}
              </span>
              <h1 className="text-3xl md:text-5xl font-serif font-bold text-primary-foreground leading-tight">
                {article.title}
              </h1>
              <div className="mt-4 flex items-center gap-2 text-primary-foreground/70 text-sm">
                <Calendar className="w-4 h-4" /> {article.date}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="py-12 md:py-16 px-4 bg-ivory">
        <div className="max-w-3xl mx-auto prose-justify">
          {article.caption && (
            <p className="text-xs text-muted-foreground italic mb-6 -mt-4">{article.caption}</p>
          )}
          {article.content && article.content.trim()
            ? renderRichText(article.content)
            : article.body.map((p, i) => (
                <p key={i} className="text-base md:text-lg text-foreground/85 leading-relaxed mb-5 font-light">
                  {p}
                </p>
              ))}

          {article.pullQuote && (
            <blockquote className="border-l-4 border-gold pl-5 my-8 italic font-serif text-xl md:text-2xl text-foreground/80">
              {article.pullQuote}
            </blockquote>
          )}

          {article.videoUrl && youtubeId(article.videoUrl) && (
            <div className="aspect-video my-8 rounded-xl overflow-hidden border border-border">
              <iframe
                src={`https://www.youtube.com/embed/${youtubeId(article.videoUrl)}`}
                title="Vidéo associée"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          )}

          {article.pdfUrl && (
            <a href={article.pdfUrl} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 px-5 py-3 rounded-lg gold-gradient text-navy-dark font-semibold text-sm hover:opacity-90 transition-opacity">
              Télécharger le document (PDF)
            </a>
          )}
        </div>
      </section>


      {/* Galerie */}
      {article.gallery && article.gallery.length > 0 && (
        <section className="pb-16 md:pb-24 px-4 bg-ivory">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mb-6 text-center">
              Galerie
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
              {article.gallery.map((src, i) => (
                <div
                  key={i}
                  className="aspect-[4/3] overflow-hidden rounded-xl border border-border shadow-sm"
                >
                  <img
                    src={src}
                    alt={`${article.title} — image ${i + 1}`}
                    loading="lazy" decoding="async"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Autres actualités */}
      <section className="py-16 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mb-8 text-center">
            À découvrir aussi
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {others.map((o) => (
              <Link
                key={o.slug}
                to={`/actualites/${o.slug}`}
                className="rounded-xl bg-card border border-border overflow-hidden card-hover group block"
              >
                <div className="h-40 overflow-hidden">
                  <img
                    src={o.image}
                    alt={o.title}
                    loading="lazy" decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-5">
                  <span className="text-xs text-gold-dark font-medium">{o.category}</span>
                  <h3 className="font-serif font-semibold text-foreground mt-1 group-hover:text-gold-dark transition-colors">
                    {o.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      </main>
      <Footer />
    </div>
  );
};

export default ArticlePage;
