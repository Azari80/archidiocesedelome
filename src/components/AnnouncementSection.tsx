import { Calendar, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const AnnouncementSection = () => {
  return (
    <section className="py-16 md:py-24 px-4 bg-ivory">
      <div className="max-w-4xl mx-auto">
        <div className="relative rounded-2xl border border-gold-light/30 bg-card p-8 md:p-12 shadow-lg overflow-hidden">
          {/* Gold accent line */}
          <div className="absolute top-0 left-0 right-0 h-1 gold-gradient" />

          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="px-3 py-1 rounded-full gold-gradient text-navy-dark text-xs font-bold uppercase tracking-wider">
              Officiel
            </span>
            <div className="flex items-center gap-1.5 text-muted-foreground text-sm">
              <Calendar className="w-4 h-4" />
              <span>10 avril 2026</span>
            </div>
          </div>

          <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-6">
            Annonce officielle
          </h2>

          <p className="text-muted-foreground leading-relaxed text-base md:text-lg mb-8">
            Dans la joie et l'action de grâce, l'Archidiocèse de Lomé accueille la nomination
            de Son Excellence <strong className="text-foreground">Mgr Isaac Jogues Kodjo Agbéménya Gaglo</strong> comme
            Archevêque de Lomé. Jusqu'à cette nomination, il était Évêque d'Aného et
            Administrateur apostolique de l'Archidiocèse de Lomé.
          </p>

          <Link
            to="/actualites/nomination-archeveque-lome"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-navy text-primary-foreground font-medium text-sm hover:bg-navy-dark transition-colors"
          >
            Lire la suite
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AnnouncementSection;
