import Seo from "@/components/Seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackButton from "@/components/BackButton";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import imgCurie from "@/assets/organisation/curie.webp";
import imgConseil from "@/assets/organisation/conseil-presbyteral.webp";
import imgLiturgie from "@/assets/services/liturgie.webp";
import imgCdae from "@/assets/organisation/cdae.webp";

import imgClerge from "@/assets/services/jeunes-pretres.webp";

const organes = [
  {
    image: imgClerge,
    title: "Annuaire du clergé",
    desc: "Rechercher une mission, une affectation paroissiale ou un service diocésain.",
    href: "/organisation/annuaire",
  },
  {
    image: imgCurie,
    title: "Curie diocésaine",
    desc: "Vicariat général, vicariat épiscopal, chancellerie et délégués épiscopaux qui assistent l'Archevêque dans le gouvernement pastoral.",
    href: "/organisation/curie",
  },
  {
    image: imgConseil,
    title: "Conseil presbytéral",
    desc: "Représentation du presbyterium, organe consultatif au service de la communion et du discernement pastoral.",
    href: "/organisation/conseil-presbyteral",
  },
  {
    image: imgLiturgie,
    title: "Office de la Liturgie",
    desc: "Au service de la beauté, de la dignité et de la fidélité des célébrations liturgiques diocésaines.",
    href: "/organisation/office-liturgie",
  },
  {
    image: imgCdae,
    title: "Conseil pour les Affaires Économiques",
    desc: "Gestion des biens temporels de l'Archidiocèse et coordination de l'Économat diocésain (CDAE).",
    href: "/organisation/cdae",
  },
];

const OrganisationPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Seo title="Organisation diocésaine — Archidiocèse de Lomé" description="Découvrez la curie, les conseils et les organismes de l’Archidiocèse de Lomé." />
      <Navbar />

      <section className="relative pt-32 md:pt-36 pb-12 md:pb-16 px-4 bg-navy-dark text-primary-foreground">
        <div className="absolute top-0 left-0 right-0 h-1 gold-gradient opacity-80" />
        <div className="max-w-5xl mx-auto text-center">
          <div className="w-16 h-0.5 gold-gradient mx-auto mb-6" />
          <h1 className="text-3xl md:text-5xl font-serif font-bold mb-4">
            Organisation de l'Archidiocèse
          </h1>
          <p className="text-primary-foreground/75 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
            Au service du Peuple de Dieu, l'Archidiocèse de Lomé s'organise autour de l'Archevêque,
            de ses conseils, de ses offices et de ses doyennés.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-20 px-4 bg-ivory">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6"><BackButton /></div>

          {/* Bandeau horizontal premium */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {organes.map(({ image, title, desc, href }) => (
              <Link
                key={title}
                to={href}
                className="group relative flex flex-col rounded-2xl overflow-hidden bg-card border border-border shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={image}
                    alt={title}
                    loading="lazy" decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/85 via-navy-dark/20 to-transparent" />
                  <div className="absolute top-0 left-0 right-0 h-1 gold-gradient opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h2 className="font-serif font-semibold text-lg text-primary-foreground leading-tight drop-shadow">
                      {title}
                    </h2>
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <p className="text-muted-foreground text-sm leading-relaxed flex-1">{desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-gold-dark group-hover:gap-2.5 transition-all">
                    Découvrir <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default OrganisationPage;
