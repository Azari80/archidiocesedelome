import { useMemo, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import { Video as VideoIcon, Play, X } from "lucide-react";
import { useVideos, type MediaVideo } from "@/hooks/useMediatheque";
import { isYouTube, youTubeThumb, youTubeEmbed } from "@/lib/youtube";

const VideoPlayer = ({ video, onClose }: { video: MediaVideo; onClose: () => void }) => {
  const embed = youTubeEmbed(video.url);
  return (
    <div
      className="fixed inset-0 z-[200] bg-navy-dark/95 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <button
        onClick={onClose}
        aria-label="Fermer"
        className="absolute top-4 right-4 w-11 h-11 inline-flex items-center justify-center rounded-full bg-ivory/10 text-primary-foreground hover:bg-ivory/20 transition-colors"
      >
        <X className="w-6 h-6" />
      </button>
      <div className="w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
        <div className="aspect-video w-full rounded-xl overflow-hidden shadow-2xl bg-black">
          {embed ? (
            <iframe
              src={`${embed}?autoplay=1`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          ) : (
            <video src={video.url} controls autoPlay className="w-full h-full">
              Votre navigateur ne prend pas en charge la lecture vidéo.
            </video>
          )}
        </div>
        {video.title && (
          <p className="text-primary-foreground font-serif text-lg mt-4 text-center">
            {video.title}
          </p>
        )}
      </div>
    </div>
  );
};

const VideosPage = () => {
  const { videos, loading } = useVideos();
  const [active, setActive] = useState<string>("all");
  const [playing, setPlaying] = useState<MediaVideo | null>(null);

  const categories = useMemo(() => {
    const set = new Set<string>();
    videos.forEach((v) => v.category && set.add(v.category));
    return Array.from(set);
  }, [videos]);

  const filtered = useMemo(
    () => (active === "all" ? videos : videos.filter((v) => v.category === active)),
    [videos, active],
  );

  const thumbOf = (v: MediaVideo) =>
    v.thumbnail_url || (isYouTube(v.url) ? youTubeThumb(v.url) : null);

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="Vidéos – Archidiocèse de Lomé"
        description="Homélies, reportages, célébrations et messages en vidéo de l'Archidiocèse de Lomé."
      />
      <Navbar />

      <section className="relative pt-32 md:pt-36 pb-12 md:pb-16 px-4 bg-navy-dark text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold-light/40 bg-gold/10 text-gold-light text-xs font-semibold tracking-[0.2em] uppercase">
            <VideoIcon className="w-3.5 h-3.5" /> Médiathèque
          </span>
          <h1 className="mt-5 text-3xl md:text-5xl font-serif font-bold mb-4">Vidéos</h1>
          <p className="text-primary-foreground/75 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
            Homélies, reportages, célébrations et messages de l'Archidiocèse de Lomé.
          </p>
          <div className="w-16 h-0.5 gold-gradient mx-auto mt-6" />
        </div>
      </section>

      <section className="py-10 md:py-14 px-4 bg-ivory">
        <div className="max-w-6xl mx-auto">
          {categories.length > 0 && (
            <div className="flex flex-wrap justify-center gap-2 mb-10">
              <button
                onClick={() => setActive("all")}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  active === "all"
                    ? "bg-navy-dark text-primary-foreground"
                    : "bg-card border border-border text-foreground hover:border-gold-light"
                }`}
              >
                Toutes
              </button>
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setActive(c)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    active === c
                      ? "bg-navy-dark text-primary-foreground"
                      : "bg-card border border-border text-foreground hover:border-gold-light"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          )}

          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="rounded-xl bg-card border border-border overflow-hidden">
                  <div className="aspect-video bg-muted animate-pulse" />
                  <div className="p-4 space-y-2">
                    <div className="h-4 w-3/4 bg-muted rounded animate-pulse" />
                  </div>
                </div>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <p className="text-center text-muted-foreground py-16">
              Les vidéos seront publiées prochainement.
            </p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((v) => {
                const thumb = thumbOf(v);
                return (
                  <button
                    key={v.id}
                    onClick={() => setPlaying(v)}
                    className="group text-left rounded-xl bg-card border border-border overflow-hidden card-hover flex flex-col focus:outline-none focus:ring-2 focus:ring-gold-dark"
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
                        <span className="w-14 h-14 rounded-full bg-navy-dark/70 group-hover:bg-gold-dark text-primary-foreground flex items-center justify-center transition-colors">
                          <Play className="w-6 h-6 ml-0.5" fill="currentColor" />
                        </span>
                      </span>
                    </div>
                    <div className="p-4 flex flex-col flex-1">
                      {v.category && (
                        <span className="px-2 py-0.5 mb-2 self-start text-xs font-medium rounded-full bg-gold/15 text-gold-dark">
                          {v.category}
                        </span>
                      )}
                      <h3 className="font-serif font-semibold text-foreground group-hover:text-gold-dark transition-colors line-clamp-2">
                        {v.title}
                      </h3>
                      {v.description && (
                        <p className="text-sm text-muted-foreground leading-relaxed mt-1 line-clamp-2">
                          {v.description}
                        </p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {playing && <VideoPlayer video={playing} onClose={() => setPlaying(null)} />}

      <Footer />
    </div>
  );
};

export default VideosPage;
