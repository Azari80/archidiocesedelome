import Seo from "@/components/Seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const milestones = [
  { year: "1892", text: "Fondation de la mission catholique de Lomé par les missionnaires de la Société du Verbe Divin." },
  { year: "1914", text: "Érection du Vicariat Apostolique du Togo, marquant l'organisation officielle de l'Église catholique au Togo." },
  { year: "1955", text: "Création du diocèse de Lomé, étape majeure dans la structuration ecclésiale du pays." },
  { year: "1969", text: "Élévation du diocèse de Lomé au rang d'Archidiocèse métropolitain." },
  { year: "2026", text: "Nomination de Mgr Isaac Jogues Kodjo Agbéménya Gaglo comme Archevêque métropolitain de Lomé." },
];

const HistoirePage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Seo title="Histoire de l’Archidiocèse — Archidiocèse de Lomé" description="Parcourez les grandes étapes de l’histoire de l’Église catholique à Lomé." />
      <Navbar />

      <section className="relative pt-32 md:pt-36 pb-12 md:pb-16 px-4 bg-navy-dark text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-16 h-0.5 gold-gradient mx-auto mb-6" />
          <h1 className="text-3xl md:text-5xl font-serif font-bold mb-4">Histoire de l'Archidiocèse</h1>
          <p className="text-primary-foreground/75 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
            Plus d'un siècle de foi, de mission et de service au cœur du peuple togolais.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 bg-ivory">
        <div className="max-w-3xl mx-auto">
          <div className="relative pl-6 md:pl-8 border-l-2 border-gold-light/50 space-y-10">
            {milestones.map((m) => (
              <div key={m.year} className="relative">
                <div className="absolute -left-[33px] md:-left-[41px] top-1 w-5 h-5 rounded-full gold-gradient ring-4 ring-ivory" />
                <div className="text-gold-dark font-serif font-bold text-xl md:text-2xl mb-2">{m.year}</div>
                <p className="text-foreground/85 leading-relaxed">{m.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/archeveque-de-lome"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg gold-gradient text-navy-dark font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              Découvrir l'Archevêque actuel <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HistoirePage;
