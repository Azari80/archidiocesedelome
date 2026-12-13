import { useNearViewport } from "@/hooks/useNearViewport";
import { Link } from "react-router-dom";
import { CalendarDays, UserRound, Radio, Images, ArrowRight } from "lucide-react";
import cathedral from "@/assets/hero-cathedral-800.webp";
import portrait from "@/assets/gaglo-officiel-portrait.webp";
import mass from "@/assets/gallery-mass.webp";
import choir from "@/assets/gallery-choir.webp";

const cards = [
  { title: "Programme officiel", desc: "Déroulé liturgique de la journée historique", icon: CalendarDays, image: cathedral, href: "/prise-de-possession-canonique#programme" },
  { title: "Qui est Mgr Gaglo ?", desc: "Biographie & parcours de l'Archevêque", icon: UserRound, image: portrait, href: "/archeveque-de-lome" },
  { title: "Suivre le direct", desc: "Retransmission de la célébration", icon: Radio, image: mass, href: "/prise-de-possession-canonique#live" },
  { title: "Galerie historique", desc: "Images de la journée du 30 mai 2026", icon: Images, image: choir, href: "/prise-de-possession-canonique#galerie" },
];

const EventHighlightSection = () => {
  const { ref, ready } = useNearViewport<HTMLDivElement>(450);
  return (
    <section className="py-20 md:py-24 bg-ivory">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-block mb-4 px-3 py-1 rounded-full border border-gold-light/40 bg-gold/10">
            <span className="text-gold-dark text-[10px] font-bold tracking-[0.2em] uppercase">Événement exceptionnel</span>
          </div>
          <h2 className="font-serif text-3xl md:text-4xl text-navy-dark mb-3">
            Prise de possession canonique
          </h2>
          <p className="text-navy-dark/70 text-sm md:text-base">
            Une journée historique pour l'Église-Famille de Dieu à Lomé — 30 mai 2026
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {cards.map((c) => {
            const Icon = c.icon;
            return (
              <Link
                key={c.title}
                to={c.href}
                className="group relative block rounded-2xl overflow-hidden border border-gold-light/30 bg-navy-dark shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 aspect-[4/5]"
              >
                <img
                  src={ready ? c.image : undefined}
                  alt={c.title}
                  loading="lazy" decoding="async"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/55 to-navy-dark/10" />
                <div className="absolute top-4 left-4 w-10 h-10 rounded-full gold-gradient flex items-center justify-center shadow-lg">
                  <Icon className="w-5 h-5 text-navy-dark" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="font-serif text-lg text-primary-foreground mb-1 leading-tight">{c.title}</h3>
                  <p className="text-xs text-primary-foreground/75 mb-3 leading-relaxed">{c.desc}</p>
                  <span className="inline-flex items-center gap-1 text-gold-light text-[11px] font-semibold tracking-wider uppercase">
                    Découvrir <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
                <div className="absolute top-0 left-0 right-0 h-[2px] gold-gradient opacity-60" />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default EventHighlightSection;
