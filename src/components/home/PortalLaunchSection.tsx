import { Link } from "react-router-dom";
import { Megaphone, Newspaper, BookOpen, Radio, ArrowRight } from "lucide-react";

const items = [
  { icon: Megaphone, title: "Communication officielle", desc: "Annonces, communiqués et messages de l'Archevêque." },
  { icon: Newspaper, title: "Actualités diocésaines", desc: "Toute la vie de l'Église-Famille de Dieu à Lomé." },
  { icon: BookOpen, title: "Ressources & documents", desc: "Textes, homélies, publications et archives." },
  { icon: Radio, title: "Retransmissions en direct", desc: "Célébrations et grands événements diocésains." },
];

const PortalLaunchSection = () => {
  return (
    <section className="py-20 md:py-24 bg-gradient-to-b from-ivory to-secondary/40">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-block mb-4 px-3 py-1 rounded-full border border-gold-light/40 bg-gold/10">
            <span className="text-gold-dark text-[10px] font-bold tracking-[0.2em] uppercase">Lancement officiel</span>
          </div>
          <h2 className="font-serif text-3xl md:text-4xl text-navy-dark mb-4 leading-tight">
            Le nouveau portail officiel de l'Archidiocèse de Lomé
          </h2>
          <p className="text-navy-dark/75 leading-relaxed">
            À l'occasion de la prise de possession canonique de Monseigneur Isaac Jogues
            Gaglo, l'Archidiocèse de Lomé inaugure officiellement son nouveau portail
            numérique institutionnel.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {items.map((it) => {
            const Icon = it.icon;
            return (
              <div
                key={it.title}
                className="group p-6 rounded-2xl bg-card border border-gold-light/25 shadow-sm hover:shadow-lg hover:border-gold-light/60 transition-all duration-500"
              >
                <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center mb-4 shadow-md">
                  <Icon className="w-6 h-6 text-navy-dark" />
                </div>
                <h3 className="font-serif text-lg text-navy-dark mb-2 leading-snug">{it.title}</h3>
                <p className="text-sm text-navy-dark/65 leading-relaxed">{it.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <Link
            to="/prise-de-possession-canonique"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg gold-gradient text-navy-dark font-semibold text-sm tracking-wide hover:opacity-90 transition-opacity shadow-lg"
          >
            Découvrir le portail <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PortalLaunchSection;
