import { Link } from "react-router-dom";
import { Newspaper, Images, Video, FileText, ArrowRight, LayoutGrid } from "lucide-react";
import { useFeaturedArticles } from "@/hooks/useArticles";
import cathedralImg from "@/assets/hero-cathedral-800.webp";

type Col = {
  icon: typeof Newspaper;
  title: string;
  desc: string;
  href: string;
  emoji: string;
};

const columns: Col[] = [
  { icon: Newspaper, emoji: "📰", title: "Actualités", desc: "Dernières nouvelles du diocèse", href: "/actualites" },
  { icon: Images, emoji: "📸", title: "Galerie Photos", desc: "Albums et événements", href: "/galerie" },
  { icon: Video, emoji: "🎥", title: "Vidéos", desc: "Homélies, reportages et célébrations", href: "/videos" },
  { icon: FileText, emoji: "📄", title: "Documents", desc: "Communiqués, décrets et publications", href: "/documents" },
];

interface Props {
  onNavigate?: () => void;
}

const MegaMenuMedia = ({ onNavigate }: Props) => {
  const { articles } = useFeaturedArticles(1);
  const featured = articles[0];

  return (
    <div className="rounded-2xl bg-ivory border border-gold-light/30 shadow-2xl overflow-hidden">
      <div className="grid grid-cols-12 gap-0">
        {/* Colonnes de navigation */}
        <div className="col-span-12 lg:col-span-8 grid grid-cols-2 lg:grid-cols-4 gap-4 p-6 lg:p-8">
          {columns.map((col) => (
            <Link
              key={col.href}
              to={col.href}
              onClick={onNavigate}
              className="group flex flex-col rounded-xl border border-gold-light/20 bg-card/40 p-4 hover:border-gold-dark/50 hover:bg-gold/5 transition-all"
            >
              <span className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center mb-3 text-lg">
                <col.icon className="w-5 h-5 text-gold-dark" />
              </span>
              <span className="font-serif text-sm font-bold text-navy-dark leading-snug group-hover:text-gold-dark transition-colors">
                {col.emoji} {col.title}
              </span>
              <span className="text-[12px] text-navy-dark/70 leading-relaxed mt-1">
                {col.desc}
              </span>
              <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-gold-dark opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all">
                Découvrir <ArrowRight className="w-3 h-3" />
              </span>
            </Link>
          ))}

          <Link
            to="/mediatheque"
            onClick={onNavigate}
            className="group col-span-2 lg:col-span-4 flex items-center justify-between gap-3 rounded-xl border border-gold-light/20 bg-navy-dark/[0.04] px-4 py-3 hover:border-gold-dark/50 hover:bg-gold/5 transition-all"
          >
            <span className="flex items-center gap-2.5">
              <LayoutGrid className="w-4 h-4 text-gold-dark" />
              <span className="font-serif text-sm font-bold text-navy-dark">
                Médiathèque — vue globale
              </span>
            </span>
            <ArrowRight className="w-4 h-4 text-gold-dark group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Publication mise en avant */}
        <aside className="hidden lg:flex col-span-4 flex-col bg-gradient-to-br from-ivory via-ivory to-gold/5 border-l border-gold-light/20 p-6">
          <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-gold-dark mb-3">
            ⭐ À la une
          </p>
          <Link
            to={featured ? `/actualites/${featured.slug}` : "/actualites"}
            onClick={onNavigate}
            className="group flex flex-col"
          >
            <div className="relative rounded-xl overflow-hidden shadow-md">
              <img
                src={featured?.image || cathedralImg}
                alt={featured?.title ?? "Archidiocèse de Lomé"}
                loading="lazy" decoding="async"
                className="w-full h-36 object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/70 via-navy-dark/10 to-transparent" />
            </div>
            <p className="font-serif text-sm font-bold text-navy-dark leading-snug mt-3 group-hover:text-gold-dark transition-colors line-clamp-3">
              {featured?.title ?? "Dernières publications de l'Archidiocèse"}
            </p>
            <span className="mt-3 inline-flex items-center gap-1.5 self-start px-3.5 py-1.5 rounded-full gold-gradient text-navy-dark text-[11px] font-bold uppercase tracking-wider group-hover:opacity-90 transition-opacity">
              Lire <ArrowRight className="w-3 h-3" />
            </span>
          </Link>
        </aside>
      </div>
    </div>
  );
};

export default MegaMenuMedia;
