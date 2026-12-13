import Seo from "@/components/Seo";
import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowLeft, Cross } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getEmeriteBySlug } from "@/data/emerites";

const EmeritePage = () => {
  const { slug } = useParams();
  const e = getEmeriteBySlug(slug);
  if (!e) return <Navigate to="/archeveque-de-lome" replace />;

  return (
    <div className="min-h-screen bg-background">
      <Seo title={e.name + " — Archidiocèse de Lomé"} description={"Biographie de " + e.name + " et ministère épiscopal à Lomé."} />
      <Navbar />
      <section className="relative bg-ivory pt-28 md:pt-32 lg:pt-36 pb-16 md:pb-24">
        <div className="absolute top-0 left-0 right-0 h-1 gold-gradient opacity-80" />
        <div className="max-w-5xl mx-auto px-4">
          <Link
            to="/archeveque-de-lome"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-gold-dark transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" /> Retour à la page Archevêque
          </Link>

          <div className="flex flex-col md:flex-row gap-10 md:gap-14 items-start">
            {/* Photo — contain, sans rognage */}
            <div className="relative w-full md:w-[340px] flex-shrink-0 mx-auto md:mx-0">
              <div className="absolute -inset-3 rounded-2xl gold-gradient opacity-15 blur-sm" />
              <div className="relative w-full aspect-[3/4] rounded-2xl bg-card border border-gold-light/30 shadow-xl overflow-hidden flex items-center justify-center">
                <img
                  src={e.img}
                  alt={e.name}
                  className="w-full h-full object-contain p-2"
                  loading="eager"
                />
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <div className="inline-flex items-center gap-2 mb-4 px-3 py-1.5 rounded-full border border-gold-light/30 bg-gold/10">
                <Cross className="w-3.5 h-3.5 text-gold-dark" />
                <span className="text-gold-dark text-xs font-semibold tracking-wider uppercase">
                  {e.rank}
                </span>
              </div>
              <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-3">
                {e.name}
              </h1>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="inline-block px-3 py-1 rounded-full bg-gold/10 text-gold-dark text-xs font-bold">
                  {e.years}
                </span>
                <span className="inline-block px-3 py-1 rounded-full bg-navy-dark/5 text-navy-dark text-xs font-semibold">
                  {e.role}
                </span>
              </div>

              <div className="w-16 h-0.5 gold-gradient mb-6" />

              <div className="space-y-5 text-foreground/85 leading-relaxed text-base md:text-lg font-light">
                {e.bio.map((p, i) => (
                  <p key={i} className="text-justify hyphens-auto">{p}</p>
                ))}
              </div>

              <div className="mt-10">
                <Link
                  to="/archeveque-de-lome"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg gold-gradient text-navy-dark font-semibold text-sm hover:opacity-90 transition-opacity"
                >
                  <ArrowLeft className="w-4 h-4" /> Retour à la page Archevêque
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default EmeritePage;
