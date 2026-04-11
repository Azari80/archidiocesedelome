import { Play } from "lucide-react";

const LiveSection = () => {
  return (
    <section className="py-16 md:py-24 px-4 bg-navy-dark" id="medias">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 mb-4 px-3 py-1.5 rounded-full border border-red-500/30 bg-red-500/10">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-red-400 text-xs font-semibold tracking-wider uppercase">En direct</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary-foreground mb-3">
            Suivez nos célébrations <span className="gold-text">en direct</span>
          </h2>
          <p className="text-primary-foreground/50 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            Rejoignez-nous en direct pour vivre la liturgie et les grands moments de l'Archidiocèse.
          </p>
        </div>

        <div className="relative rounded-xl overflow-hidden shadow-2xl border border-gold-light/10">
          <div className="aspect-video">
            <iframe
              src="https://www.youtube.com/embed/2E_v3-w4dE8"
              title="Célébration en direct — Archidiocèse de Lomé"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
              loading="lazy"
            />
          </div>
        </div>

        <div className="text-center mt-8">
          <a
            href="https://www.youtube.com/live/2E_v3-w4dE8?si=ONkxJeOkdUQV61Pc"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-red-600 text-white text-sm font-medium hover:bg-red-700 transition-colors"
          >
            <Play className="w-4 h-4" />
            Regarder sur YouTube
          </a>
        </div>
      </div>
    </section>
  );
};

export default LiveSection;
