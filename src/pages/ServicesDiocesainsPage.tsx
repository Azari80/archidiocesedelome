import Seo from "@/components/Seo";
import { useMemo, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackButton from "@/components/BackButton";
import { ServiceCardItem } from "@/components/ServiceCardItem";
import { servicesIndex, serviceCategories, ServiceCategory } from "@/data/servicesIndex";

const ServicesDiocesainsPage = () => {
  const [active, setActive] = useState<ServiceCategory | "Tous">("Tous");

  const filtered = useMemo(
    () => (active === "Tous" ? servicesIndex : servicesIndex.filter((s) => s.category === active)),
    [active],
  );

  const tabs: ("Tous" | ServiceCategory)[] = ["Tous", ...serviceCategories];

  return (
    <div className="min-h-screen bg-background">
      <Seo title="Services diocésains — Archidiocèse de Lomé" description="Retrouvez les services de pastorale, de formation et d’accompagnement du diocèse de Lomé." />
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 md:pt-36 pb-14 md:pb-20 px-4 bg-navy-dark text-primary-foreground overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.05] pointer-events-none"
          style={{ backgroundImage: "radial-gradient(circle at 20% 20%, white 1px, transparent 1px)", backgroundSize: "26px 26px" }}
        />
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="w-16 h-0.5 gold-gradient mx-auto mb-6" />
          <p className="gold-text text-xs font-semibold tracking-[0.22em] uppercase mb-3">Au service du Peuple de Dieu</p>
          <h1 className="text-3xl md:text-5xl font-serif font-bold mb-4">Services diocésains</h1>
          <p className="text-primary-foreground/75 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
            Les services et conseils de l'Archidiocèse de Lomé œuvrent autour de l'Archevêque pour
            annoncer l'Évangile et accompagner la vie de l'Église dans toutes ses dimensions.
          </p>
        </div>
      </section>

      {/* Filters bar */}
      <div className="sticky top-20 md:top-24 lg:top-28 z-30 bg-ivory/95 backdrop-blur border-b border-gold-light/30">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-2 overflow-x-auto scrollbar-thin">
          {tabs.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setActive(t)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-semibold tracking-[0.12em] uppercase transition-all ${
                active === t
                  ? "bg-navy-dark text-primary-foreground shadow"
                  : "bg-ivory border border-gold-light/40 text-navy-dark/75 hover:text-gold-dark hover:border-gold-light/70"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <section className="py-12 md:py-16 px-4 bg-ivory">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6"><BackButton /></div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {filtered.map((s) => (
              <ServiceCardItem key={s.id} service={s} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServicesDiocesainsPage;
