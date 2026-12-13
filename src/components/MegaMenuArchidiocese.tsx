import { Link } from "react-router-dom";
import { ChevronRight, ArrowRight } from "lucide-react";
import curieImg from "@/assets/organisation/curie.webp";
import conseilImg from "@/assets/organisation/conseil-presbyteral.webp";
import cdaeImg from "@/assets/organisation/cdae.webp";
import oeuvresImg from "@/assets/organisation/oeuvres.webp";
import liturgieImg from "@/assets/services/liturgie.webp";
import communicationsImg from "@/assets/services/communications.webp";
import santeImg from "@/assets/services/sante.webp";
import jeunesImg from "@/assets/services/jeunes.webp";
import ecoleImg from "@/assets/services/ecole.webp";
import ocdiImg from "@/assets/services/ocdi.webp";
import familleImg from "@/assets/services/famille.webp";
import cathedralImg from "@/assets/hero-cathedral-800.webp";

type Item = { label: string; href: string };
type Column = { kicker?: string; title: string; items: Item[] };

const columns: Column[] = [
  {
    kicker: "Découvrir",
    title: "L'Archidiocèse",
    items: [
      { label: "Histoire", href: "/archidiocese/histoire" },
      { label: "Archevêque", href: "/archeveque-de-lome" },
      { label: "Coin de l'Archevêque", href: "/archeveque/coin" },
      { label: "Nominations", href: "/archidiocese/nominations" },
    ],
  },
  {
    title: "Organisation",
    items: [
      { label: "Curie diocésaine", href: "/organisation/curie" },
      { label: "Annuaire du clergé", href: "/organisation/annuaire" },
      { label: "Conseil presbytéral", href: "/organisation/conseil-presbyteral" },
      { label: "Office de la Liturgie", href: "/organisation/office-liturgie" },
      { label: "Conseil pour les Affaires Économiques", href: "/organisation/cdae" },
      { label: "Voir l'organisation", href: "/archidiocese/organisation" },
    ],
  },
  {
    title: "Services diocésains",
    items: [
      { label: "Services administratifs", href: "/services/administratifs" },
      { label: "Communications", href: "/services/communications" },
      { label: "Pastorale", href: "/services/pastorale-famille" },
      { label: "Liturgie & musique sacrée", href: "/services/liturgie" },
      { label: "Catéchèse", href: "/services/catechese" },
      { label: "Tous les services", href: "/archidiocese/services" },
    ],
  },
  {
    title: "Œuvres, Aumôneries & Institutions",
    items: [
      { label: "Enseignement catholique", href: "/services/enseignement" },
      { label: "Pastorale de la santé", href: "/services/sante" },
      { label: "OCDI / Caritas", href: "/services/ocdi" },
      { label: "Pastorale des jeunes", href: "/services/pastorale-jeunes" },
      { label: "Pastorale des vocations", href: "/services/vocations" },
      { label: "Toutes les œuvres", href: "/oeuvres-aumoneries-institutions" },
    ],
  },
];

const thumbs: { src: string; label: string; href: string }[] = [
  { src: curieImg, label: "Curie", href: "/organisation/curie" },
  { src: conseilImg, label: "Presbytéral", href: "/organisation/conseil-presbyteral" },
  { src: cdaeImg, label: "CDAE", href: "/organisation/cdae" },
  { src: liturgieImg, label: "Liturgie", href: "/services/liturgie" },
  { src: communicationsImg, label: "Médias", href: "/services/communications" },
  { src: santeImg, label: "Santé", href: "/services/sante" },
  { src: jeunesImg, label: "Jeunes", href: "/services/pastorale-jeunes" },
  { src: ecoleImg, label: "Écoles", href: "/services/enseignement" },
  { src: ocdiImg, label: "OCDI", href: "/services/ocdi" },
  { src: familleImg, label: "Famille", href: "/services/pastorale-famille" },
  { src: oeuvresImg, label: "Œuvres", href: "/oeuvres-aumoneries-institutions" },
];

interface Props {
  onNavigate?: () => void;
}

const MegaMenuArchidiocese = ({ onNavigate }: Props) => {
  return (
    <div className="rounded-2xl bg-ivory border border-gold-light/30 shadow-2xl overflow-hidden">
      <div className="grid grid-cols-12 gap-0">
        {/* Columns */}
        <div className="col-span-12 lg:col-span-8 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-6 p-6 lg:p-8">
          {columns.map((col) => (
            <div key={col.title}>
              {col.kicker && (
                <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-gold-dark mb-1">
                  {col.kicker}
                </p>
              )}
              <h4 className="font-serif text-sm font-bold text-navy-dark mb-3 leading-snug">
                {col.title}
              </h4>
              <div className="w-8 h-px gold-gradient mb-3" />
              <ul className="space-y-1.5">
                {col.items.map((it) => (
                  <li key={it.href + it.label}>
                    <Link
                      to={it.href}
                      onClick={onNavigate}
                      className="group flex items-center gap-1.5 text-[13px] text-navy-dark/80 hover:text-gold-dark transition-colors py-1"
                    >
                      <span className="border-b border-transparent group-hover:border-gold-dark transition-colors">
                        {it.label}
                      </span>
                      <ChevronRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-70 group-hover:translate-x-0 transition-all" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Visual card */}
        <aside className="hidden lg:flex col-span-4 flex-col bg-gradient-to-br from-ivory via-ivory to-gold/5 border-l border-gold-light/20 p-6">
          <div className="relative rounded-xl overflow-hidden shadow-md group">
            <img
              src={cathedralImg}
              alt="Cathédrale du Sacré-Cœur de Lomé"
              loading="lazy" decoding="async"
              className="w-full h-40 object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 via-navy-dark/20 to-transparent" />
            <div className="absolute bottom-3 left-3 right-3 text-primary-foreground">
              <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-gold-light mb-0.5">
                Au service de la mission
              </p>
              <p className="font-serif text-sm leading-snug">
                Pour le bien de l'Église
              </p>
            </div>
          </div>

          <p className="text-xs text-navy-dark/70 leading-relaxed mt-4">
            L'Archidiocèse de Lomé œuvre chaque jour pour annoncer l'Évangile,
            servir les fidèles et bâtir une Église vivante.
          </p>

          <Link
            to="/archidiocese/histoire"
            onClick={onNavigate}
            className="mt-3 inline-flex items-center gap-1.5 self-start px-3.5 py-1.5 rounded-full gold-gradient text-navy-dark text-[11px] font-bold uppercase tracking-wider hover:opacity-90 transition-opacity"
          >
            Découvrir <ArrowRight className="w-3 h-3" />
          </Link>

          {/* Thumbs grid */}
          <div className="mt-5 grid grid-cols-4 gap-1.5">
            {thumbs.slice(0, 8).map((t) => (
              <Link
                key={t.label}
                to={t.href}
                onClick={onNavigate}
                title={t.label}
                className="relative block aspect-square rounded-md overflow-hidden group ring-1 ring-gold-light/20 hover:ring-gold-dark/60 transition-all"
              >
                <img
                  src={t.src}
                  alt={t.label}
                  loading="lazy" decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-navy-dark/30 group-hover:bg-navy-dark/10 transition-colors" />
                <span className="absolute inset-x-0 bottom-0 px-1 py-0.5 text-[9px] font-semibold text-primary-foreground bg-gradient-to-t from-navy-dark/90 to-transparent text-center truncate">
                  {t.label}
                </span>
              </Link>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
};

export default MegaMenuArchidiocese;
