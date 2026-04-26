import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Building2, Users, BookOpen, Church } from "lucide-react";

const organes = [
  {
    icon: Building2,
    title: "Curie diocésaine",
    desc: "L'ensemble des organismes et services qui assistent l'Archevêque dans le gouvernement de l'Archidiocèse.",
  },
  {
    icon: BookOpen,
    title: "Conseil presbytéral",
    desc: "Représentation du presbyterium qui aide l'Archevêque dans le gouvernement pastoral du diocèse.",
  },
  {
    icon: Users,
    title: "Conseil pastoral diocésain",
    desc: "Lieu de discernement et de proposition réunissant prêtres, religieux et laïcs au service de la mission.",
  },
  {
    icon: Church,
    title: "Doyennés et paroisses",
    desc: "Le territoire de l'Archidiocèse est organisé en doyennés regroupant les paroisses au plus près des fidèles.",
  },
];

const OrganisationPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="relative pt-24 md:pt-28 pb-12 md:pb-16 px-4 bg-navy-dark text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-16 h-0.5 gold-gradient mx-auto mb-6" />
          <h1 className="text-3xl md:text-5xl font-serif font-bold mb-4">Organisation de l'Archidiocèse</h1>
          <p className="text-primary-foreground/75 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
            Au service du Peuple de Dieu, l'Archidiocèse de Lomé s'organise autour de l'Archevêque, de ses conseils et de ses paroisses.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 bg-ivory">
        <div className="max-w-5xl mx-auto grid sm:grid-cols-2 gap-5 md:gap-6">
          {organes.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="p-6 md:p-7 rounded-2xl bg-card border border-border card-hover">
              <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-4">
                <Icon className="w-6 h-6 text-gold-dark" />
              </div>
              <h3 className="font-serif font-semibold text-lg text-foreground mb-2">{title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default OrganisationPage;
