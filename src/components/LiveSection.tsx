import { useNearViewport } from "@/hooks/useNearViewport";
import { useState } from "react";
import { Play, Youtube } from "lucide-react";
import coverOverlay from "@/assets/slide-prise-possession.webp";
import { useCurrentLive } from "@/hooks/useLiveStream";

const CHANNEL_URL = "https://www.youtube.com/@cathedraledelomeofficiel5865";

const LiveSection = () => {
  const { ref, ready } = useNearViewport<HTMLElement>();
  const [playing, setPlaying] = useState(false);
  const { live } = useCurrentLive(ready);
  const embedUrl = live.youtubeVideoId
    ? `https://www.youtube.com/embed/${live.youtubeVideoId}?autoplay=1`
    : live.youtubeUrl;
  const liveUrl = live.youtubeUrl;
  const thumbnail = live.thumbnailUrl || coverOverlay;

  return (
    <section ref={ref}
      className="relative py-16 md:py-24 px-4 bg-gradient-to-b from-navy-dark via-navy to-navy-dark"
      id="medias"
    >
      <div className="absolute top-0 left-0 right-0 h-px gold-gradient opacity-60" />

      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 mb-4 px-3 py-1.5 rounded-full border border-gold-light/40 bg-gold/10">
            <span className="text-gold text-xs font-semibold tracking-[0.2em] uppercase">
              JOURNÉE HISTORIQUE
            </span>
          </div>
          <h2 className="text-2xl md:text-4xl font-serif font-bold text-primary-foreground mb-4">
            Revoir nos célébrations <span className="gold-text">historiques</span>
          </h2>
          <p className="text-primary-foreground/60 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            Rejoignez-nous pour vivre la liturgie et les grands moments de l'Archidiocèse de Lomé,
            en communion avec l'Église-Famille de Dieu.
          </p>
        </div>

        <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gold-light/20 group">
          <div className="aspect-video relative bg-navy-dark">
            {playing ? (
              <iframe
                src={embedUrl}
                title="Célébration en direct — Archidiocèse de Lomé"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            ) : (
              <button
                onClick={() => setPlaying(true)}
                className="absolute inset-0 w-full h-full group/play"
                aria-label="Cliquer pour lancer la diffusion"
              >
                <img
                  src={ready ? thumbnail : undefined}
                  alt="Couverture chaîne YouTube — Cathédrale de Lomé"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover/play:scale-105"
                  loading="lazy" decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/90 via-navy-dark/40 to-navy-dark/30" />

                <div className="relative z-10 h-full flex flex-col items-center justify-center">
                  <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-red-600/95 flex items-center justify-center shadow-2xl ring-4 ring-white/20 transition-transform duration-300 group-hover/play:scale-110">
                    <Play className="w-9 h-9 md:w-11 md:h-11 text-white ml-1" fill="currentColor" />
                  </div>
                  <span className="mt-5 text-primary-foreground/90 text-xs md:text-sm tracking-[0.25em] uppercase font-semibold">
                    Cliquer pour lancer la diffusion
                  </span>
                </div>
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8">
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-red-600 text-white text-sm font-semibold hover:bg-red-700 transition-colors shadow-lg"
          >
            <Play className="w-4 h-4" fill="currentColor" />
            Suivre en direct sur YouTube
          </a>
          <a
            href={CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-gold-light/40 text-primary-foreground text-sm font-medium hover:bg-gold/10 transition-colors"
          >
            <Youtube className="w-4 h-4" />
            Voir toutes les vidéos
          </a>
        </div>
      </div>
    </section>
  );
};

export default LiveSection;
