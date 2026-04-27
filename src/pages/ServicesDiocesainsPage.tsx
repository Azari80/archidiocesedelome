import { useMemo } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Building2,
  Megaphone,
  Scale,
  BookOpen,
  HeartHandshake,
  Music2,
  GraduationCap,
  Users,
  Stethoscope,
  Coins,
  Landmark,
  HandHeart,
} from "lucide-react";

type Service = {
  id: string;
  icon: typeof Building2;
  title: string;
  desc: string;
  category: "Administration" | "Pastorale" | "Communication & Droit" | "Œuvres & Finances";
};

const services: Service[] = [
  // Administration & gouvernement
  {
    id: "administratifs",
    icon: Building2,
    title: "Services administratifs",
    desc: "Chancellerie, secrétariat général et coordination des bureaux de la Curie diocésaine au service de l'Archevêque.",
    category: "Administration",
  },
  // Communication & Droit
  {
    id: "communications",
    icon: Megaphone,
    title: "Service des communications",
    desc: "Information, relations avec les médias, présence numérique et publications officielles de l'Archidiocèse.",
    category: "Communication & Droit",
  },
  {
    id: "droit",
    icon: Scale,
    title: "Service du droit (Tribunal & Chancellerie canonique)",
    desc: "Officialité, droit canonique, traitement des causes matrimoniales et conseils juridiques diocésains.",
    category: "Communication & Droit",
  },
  // Pastorale
  {
    id: "catechese",
    icon: BookOpen,
    title: "Service de la catéchèse",
    desc: "Coordination de la catéchèse, formation des catéchistes et accompagnement des étapes de l'initiation chrétienne.",
    category: "Pastorale",
  },
  {
    id: "liturgie",
    icon: Music2,
    title: "Service de la liturgie et de la musique sacrée",
    desc: "Animation liturgique, formation des équipes liturgiques et promotion du chant sacré dans les paroisses.",
    category: "Pastorale",
  },
  {
    id: "famille",
    icon: HeartHandshake,
    title: "Pastorale de la famille",
    desc: "Préparation au mariage, accompagnement des couples et soutien aux familles dans toutes les étapes de leur vie.",
    category: "Pastorale",
  },
  {
    id: "jeunes",
    icon: Users,
    title: "Pastorale des jeunes et des vocations",
    desc: "Animation des mouvements de jeunes, JMJ, JNJ et accompagnement vocationnel au service de l'Église locale.",
    category: "Pastorale",
  },
  {
    id: "sante",
    icon: Stethoscope,
    title: "Pastorale de la santé",
    desc: "Aumôneries hospitalières, accompagnement des malades et coordination des œuvres de santé catholiques.",
    category: "Pastorale",
  },
  {
    id: "enseignement",
    icon: GraduationCap,
    title: "Enseignement catholique",
    desc: "Coordination des écoles, collèges et lycées catholiques de l'Archidiocèse et formation des éducateurs.",
    category: "Pastorale",
  },
  // Œuvres & Finances
  {
    id: "caritas",
    icon: HandHeart,
    title: "Caritas / Pastorale du développement",
    desc: "Œuvres caritatives, action sociale, solidarité et projets de développement humain intégral.",
    category: "Œuvres & Finances",
  },
  {
    id: "finances",
    icon: Coins,
    title: "Économat diocésain",
    desc: "Gestion financière, comptabilité et administration des biens temporels de l'Archidiocèse.",
    category: "Œuvres & Finances",
  },
  {
    id: "patrimoine",
    icon: Landmark,
    title: "Service du patrimoine et des constructions",
    desc: "Suivi des chantiers, entretien des édifices religieux et préservation du patrimoine sacré diocésain.",
    category: "Œuvres & Finances",
  },
];

const categories: Service["category"][] = [
  "Administration",
  "Communication & Droit",
  "Pastorale",
  "Œuvres & Finances",
];

const ServicesDiocesainsPage = () => {
  const { hash } = useLocation();

  const grouped = useMemo(() => {
    return categories.map((cat) => ({
      cat,
      items: services.filter((s) => s.category === cat),
    }));
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="relative pt-24 md:pt-28 pb-12 md:pb-16 px-4 bg-navy-dark text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-16 h-0.5 gold-gradient mx-auto mb-6" />
          <h1 className="text-3xl md:text-5xl font-serif font-bold mb-4">
            Services diocésains
          </h1>
          <p className="text-primary-foreground/75 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
            Au service du Peuple de Dieu, les services et commissions de l'Archidiocèse
            de Lomé œuvrent autour de l'Archevêque pour annoncer l'Évangile et
            accompagner la vie de l'Église.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 bg-ivory">
        <div className="max-w-6xl mx-auto space-y-14">
          {grouped.map(({ cat, items }) => (
            <div key={cat}>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-px gold-gradient" />
                <h2 className="text-xs md:text-sm font-semibold tracking-[0.2em] uppercase text-gold-dark">
                  {cat}
                </h2>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
                {items.map(({ id, icon: Icon, title, desc }) => {
                  const isTarget = hash === `#${id}`;
                  return (
                    <article
                      id={id}
                      key={id}
                      className={`p-6 md:p-7 rounded-2xl bg-card border card-hover transition-all ${
                        isTarget
                          ? "border-gold-dark shadow-lg ring-2 ring-gold/30"
                          : "border-border"
                      }`}
                    >
                      <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-4">
                        <Icon className="w-6 h-6 text-gold-dark" />
                      </div>
                      <h3 className="font-serif font-semibold text-lg text-foreground mb-2 leading-snug">
                        {title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {desc}
                      </p>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServicesDiocesainsPage;
