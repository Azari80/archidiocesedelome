import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { Building2, Users, BookOpen, Wallet, ArrowRight } from "lucide-react";

const organes = [
  {
    icon: Building2,
    title: "Curie diocésaine",
    desc: "Vicariat général, vicariat épiscopal, chancellerie et délégués épiscopaux qui assistent l'Archevêque.",
    href: "/organisation/curie",
  },
  {
    icon: Users,
    title: "Conseil presbytéral",
    desc: "Représentation du presbyterium qui aide l'Archevêque dans le gouvernement pastoral du diocèse.",
    href: "/organisation/conseil-presbyteral",
  },
  {
    icon: BookOpen,
    title: "Office de la Liturgie",
    desc: "Au service de la beauté, de la dignité et de la fidélité des célébrations liturgiques diocésaines.",
    href: "/organisation/office-liturgie",
  },
  {
    icon: Wallet,
    title: "Conseil pour les Affaires Économiques (CDAE)",
    desc: "Gestion des biens temporels de l'Archidiocèse et coordination de l'Économat diocésain.",
    href: "/organisation/cdae",
  },
];

const OrganisationPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="relative pt-24 md:pt-28 pb-12 md:pb-16 px-4 bg-navy-dark text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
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

      <section className="py-16 md:py-24 px-4 bg-ivory">
        <div className="max-w-5xl mx-auto grid sm:grid-cols-2 gap-5 md:gap-6">
          {organes.map(({ icon: Icon, title, desc, href }) => (
            <Link
              key={title}
              to={href}
              className="group p-6 md:p-7 rounded-2xl bg-card border border-border card-hover relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1 gold-gradient opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Icon className="w-6 h-6 text-gold-dark" />
              </div>
              <h2 className="font-serif font-semibold text-lg text-foreground mb-2">{title}</h2>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">{desc}</p>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-gold-dark group-hover:gap-2.5 transition-all">
                Découvrir <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default OrganisationPage;
