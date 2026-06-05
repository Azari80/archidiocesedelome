import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Calendar, Download, Tag } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import ShareButtons from "@/components/ShareButtons";
import {
  useArchbishopPost,
  ARCHBISHOP_CATEGORY_LABELS,
  type ArchbishopCategory,
} from "@/hooks/useArchbishopPosts";
import { renderRichText } from "@/lib/richText";
import NotFound from "./NotFound";

const formatDate = (d?: string | null) =>
  d ? new Date(d).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" }) : null;

const ArchbishopPostPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const { post, prev, next, loading } = useArchbishopPost(slug);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Chargement…</p>
      </div>
    );
  }

  if (!post) return <NotFound />;

  const categoryLabel = ARCHBISHOP_CATEGORY_LABELS[post.category as ArchbishopCategory] ?? post.category;

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title={`${post.title} — Coin de l'Archevêque`}
        description={post.excerpt ?? post.title}
        type="article"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.title,
          description: post.excerpt ?? undefined,
          datePublished: post.display_date ?? post.published_at ?? undefined,
          author: { "@type": "Person", name: "Mgr Isaac Jogues Kodjo Agbéménya Gaglo" },
          publisher: { "@type": "Organization", name: "Archidiocèse de Lomé" },
        }}
      />
      <Navbar />

      {/* Hero */}
      <section className="relative pt-28 md:pt-32 lg:pt-36">
        <div className="relative h-[55vh] min-h-[380px] overflow-hidden bg-navy-dark">
          {post.cover_image_url ? (
            <img
              src={post.cover_image_url}
              alt={post.title}
              loading="eager"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover"
              style={{ objectPosition: "center top" }}
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-navy-dark to-navy" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/50 to-navy-dark/20" />
          <div className="absolute inset-0 flex items-end">
            <div className="max-w-4xl mx-auto px-4 sm:px-8 pb-10 md:pb-16 w-full">
              <Link
                to="/archeveque/coin"
                className="inline-flex items-center gap-2 text-gold-light hover:text-gold text-sm mb-5"
              >
                <ArrowLeft className="w-4 h-4" /> Coin de l'Archevêque
              </Link>
              <span className="inline-flex items-center gap-1.5 mb-4 px-3 py-1 rounded-full border border-gold-light/40 bg-gold/10 text-gold-light text-xs font-semibold tracking-[0.2em] uppercase">
                <Tag className="w-3 h-3" /> {categoryLabel}
              </span>
              <h1 className="text-3xl md:text-5xl font-serif font-bold text-primary-foreground leading-tight">
                {post.title}
              </h1>
              {formatDate(post.display_date) && (
                <div className="mt-4 flex items-center gap-2 text-primary-foreground/70 text-sm">
                  <Calendar className="w-4 h-4" /> {formatDate(post.display_date)}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="py-12 md:py-16 px-4 bg-ivory">
        <div className="max-w-3xl mx-auto prose-justify">
          {post.excerpt && (
            <p className="text-lg md:text-xl text-foreground/80 font-serif italic leading-relaxed mb-8 pb-8 border-b border-border">
              {post.excerpt}
            </p>
          )}

          {post.content && post.content.trim() ? (
            renderRichText(post.content)
          ) : (
            <p className="text-muted-foreground">Le contenu intégral sera publié prochainement.</p>
          )}

          {post.pdf_url && (
            <a
              href={post.pdf_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-8 px-5 py-3 rounded-lg gold-gradient text-navy-dark font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              <Download className="w-4 h-4" /> Télécharger le document (PDF)
            </a>
          )}

          {/* Partage */}
          <div className="mt-10 pt-8 border-t border-border">
            <ShareButtons title={post.title} />
          </div>
        </div>
      </section>

      {/* Précédent / Suivant */}
      {(prev || next) && (
        <section className="pb-16 md:pb-20 px-4 bg-ivory">
          <div className="max-w-3xl mx-auto grid sm:grid-cols-2 gap-4">
            {prev ? (
              <Link
                to={`/archeveque/coin/${prev.slug}`}
                className="group rounded-xl border border-border bg-card p-5 hover:border-gold-light transition-colors"
              >
                <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  <ArrowLeft className="w-3.5 h-3.5" /> Précédent
                </span>
                <p className="mt-2 font-serif font-semibold text-foreground group-hover:text-gold-dark transition-colors line-clamp-2">
                  {prev.title}
                </p>
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link
                to={`/archeveque/coin/${next.slug}`}
                className="group rounded-xl border border-border bg-card p-5 text-right hover:border-gold-light transition-colors sm:col-start-2"
              >
                <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Suivant <ArrowRight className="w-3.5 h-3.5" />
                </span>
                <p className="mt-2 font-serif font-semibold text-foreground group-hover:text-gold-dark transition-colors line-clamp-2">
                  {next.title}
                </p>
              </Link>
            )}
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
};

export default ArchbishopPostPage;
