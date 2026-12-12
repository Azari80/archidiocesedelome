import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import {
  LayoutGrid,
  Newspaper,
  Images,
  Video as VideoIcon,
  FileText,
  ArrowRight,
  Play,
  Download,
} from "lucide-react";
import { useArticles } from "@/hooks/useArticles";
import { useVideos, useDocuments, useGalleryAlbums } from "@/hooks/useMediatheque";
import { isYouTube, youTubeThumb } from "@/lib/youtube";

const SectionHeader = ({
  icon: Icon,
  title,
  href,
}: {
  icon: typeof Newspaper;
  title: string;
  href: string;
}) => (
  <div className="flex items-end justify-between gap-3 mb-6">
    <h2 className="flex items-center gap-3 font-serif text-2xl md:text-3xl font-bold text-navy-dark">
      <span className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center">
        <Icon className="w-5 h-5 text-gold-dark" />
      </span>
      {title}
    </h2>
    <Link
      to={href}
      className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-dark hover:gap-2.5 transition-all whitespace-nowrap"
    >
      Tout voir <ArrowRight className="w-4 h-4" />
    </Link>
  </div>
);

const MediathequePage = () => {
  const { articles } = useArticles(3);
  const { videos } = useVideos();
  const { documents } = useDocuments();
  const { albums } = useGalleryAlbums();

  const latestVideos = videos.slice(0, 3);
  const latestDocs = documents.slice(0, 4);
  const latestAlbums = albums.slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="Médiathèque – Archidiocèse de Lomé"
        description="Le portail média de l'Archidiocèse de Lomé : actualités, galerie photos, vidéos et documents officiels."
      />
      <Navbar />

      <section className="relative pt-32 md:pt-36 pb-12 md:pb-16 px-4 bg-navy-dark text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold-light/40 bg-gold/10 text-gold-light text-xs font-semibold tracking-[0.2em] uppercase">
            <LayoutGrid className="w-3.5 h-3.5" /> Centre Média
          </span>
          <h1 className="mt-5 text-3xl md:text-5xl font-serif font-bold mb-4">Médiathèque</h1>
          <p className="text-primary-foreground/75 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
            Toutes les ressources multimédia de l'Archidiocèse de Lomé : actualités, photos,
            vidéos et documents, au même endroit.
          </p>
          <div className="w-16 h-0.5 gold-gradient mx-auto mt-6" />
        </div>
      </section>

      {/* Accès rapides */}
      <section className="py-10 px-4 bg-ivory">
        <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Newspaper, label: "Actualités", href: "/actualites" },
            { icon: Images, label: "Galerie Photos", href: "/galerie" },
            { icon: VideoIcon, label: "Vidéos", href: "/videos" },
            { icon: FileText, label: "Documents", href: "/documents" },
          ].map((q) => (
            <Link
              key={q.href}
              to={q.href}
              className="group flex flex-col items-center text-center gap-3 rounded-xl border border-gold-light/30 bg-card p-6 hover:border-gold-dark/50 hover:shadow-md transition-all"
            >
              <span className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                <q.icon className="w-6 h-6 text-gold-dark" />
              </span>
              <span className="font-serif font-semibold text-navy-dark group-hover:text-gold-dark transition-colors">
                {q.label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <div className="bg-ivory pb-16 px-4 space-y-16">
        {/* Dernières actualités */}
        {articles.length > 0 && (
          <section className="max-w-6xl mx-auto">
            <SectionHeader icon={Newspaper} title="Dernières actualités" href="/actualites" />
            <div className="grid md:grid-cols-3 gap-6">
              {articles.map((a) => (
                <article
                  key={a.slug}
                  className="rounded-xl bg-card border border-border overflow-hidden card-hover group flex flex-col"
                >
                  <Link to={`/actualites/${a.slug}`} className="block overflow-hidden h-44 bg-ivory">
                    {a.image ? (
                      <img
                        src={a.image}
                        alt={a.title}
                        loading="lazy" decoding="async"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full grid place-items-center text-muted-foreground text-sm">
                        Archidiocèse de Lomé
                      </div>
                    )}
                  </Link>
                  <div className="p-5 flex flex-col flex-1">
                    <span className="px-2 py-0.5 mb-2 self-start text-xs font-medium rounded-full bg-gold/15 text-gold-dark">
                      {a.category}
                    </span>
                    <h3 className="font-serif font-semibold text-foreground group-hover:text-gold-dark transition-colors line-clamp-2">
                      <Link to={`/actualites/${a.slug}`}>{a.title}</Link>
                    </h3>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Derniers albums */}
        {latestAlbums.length > 0 && (
          <section className="max-w-6xl mx-auto">
            <SectionHeader icon={Images} title="Galerie Photos" href="/galerie" />
            <div className="grid md:grid-cols-3 gap-6">
              {latestAlbums.map((al) => (
                <Link
                  key={al.album}
                  to="/galerie"
                  className="group relative rounded-xl overflow-hidden border border-gold-light/20 h-56"
                >
                  <img
                    src={al.cover}
                    alt={al.label}
                    loading="lazy" decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/85 via-navy-dark/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-primary-foreground">
                    <p className="font-serif font-semibold leading-snug">{al.label}</p>
                    <p className="text-xs text-primary-foreground/75 mt-0.5">
                      {al.count} photo{al.count > 1 ? "s" : ""}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Dernières vidéos */}
        {latestVideos.length > 0 && (
          <section className="max-w-6xl mx-auto">
            <SectionHeader icon={VideoIcon} title="Vidéos" href="/videos" />
            <div className="grid md:grid-cols-3 gap-6">
              {latestVideos.map((v) => {
                const thumb = v.thumbnail_url || (isYouTube(v.url) ? youTubeThumb(v.url) : null);
                return (
                  <Link
                    key={v.id}
                    to="/videos"
                    className="group rounded-xl bg-card border border-border overflow-hidden card-hover"
                  >
                    <div className="relative aspect-video bg-navy-dark/80 overflow-hidden">
                      {thumb ? (
                        <img
                          src={thumb}
                          alt={v.title}
                          loading="lazy" decoding="async"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full grid place-items-center text-primary-foreground/60 text-sm">
                          Vidéo
                        </div>
                      )}
                      <span className="absolute inset-0 flex items-center justify-center">
                        <span className="w-12 h-12 rounded-full bg-navy-dark/70 group-hover:bg-gold-dark text-primary-foreground flex items-center justify-center transition-colors">
                          <Play className="w-5 h-5 ml-0.5" fill="currentColor" />
                        </span>
                      </span>
                    </div>
                    <div className="p-4">
                      <h3 className="font-serif font-semibold text-foreground group-hover:text-gold-dark transition-colors line-clamp-2">
                        {v.title}
                      </h3>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* Derniers documents */}
        {latestDocs.length > 0 && (
          <section className="max-w-6xl mx-auto">
            <SectionHeader icon={FileText} title="Documents" href="/documents" />
            <div className="grid sm:grid-cols-2 gap-4">
              {latestDocs.map((d) => (
                <a
                  key={d.id}
                  href={d.file_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-xl bg-card border border-gold-light/30 p-4 hover:shadow-md transition-shadow"
                >
                  <span className="w-11 h-11 rounded-xl bg-gold/10 flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5 text-gold-dark" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-navy-dark truncate group-hover:text-gold-dark transition-colors">
                      {d.title}
                    </p>
                    <p className="text-xs text-muted-foreground">{d.category} · {d.format ?? "PDF"}</p>
                  </div>
                  <Download className="w-5 h-5 text-gold-dark shrink-0" />
                </a>
              ))}
            </div>
          </section>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default MediathequePage;
