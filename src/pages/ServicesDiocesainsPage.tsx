import BackButton from "@/components/BackButton";
import Seo from "@/components/Seo";
import { useMemo, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ServiceHero } from "@/components/services/ServicePage";
import { Search } from "lucide-react";
import { ServiceCardItem } from "@/components/ServiceCardItem";
import {
  servicesIndex,
  serviceCategories,
  ServiceCategory,
} from "@/data/servicesIndex";

const ServicesDiocesainsPage = () => {
  const [active, setActive] = useState<ServiceCategory | "Tous">("Tous");

  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const norm = (s: string) =>
      s
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/œ/g, "oe")
        .replace(/[^a-z0-9]+/g, " ")
        .trim();
    const terms = norm(query).split(" ");
    return servicesIndex.filter(
      (s) =>
        (active === "Tous" || s.category === active) &&
        terms.every((t) =>
          norm([s.title, s.short, s.category].join(" ")).includes(t),
        ),
    );
  }, [query, active]);

  const tabs: ("Tous" | ServiceCategory)[] = ["Tous", ...serviceCategories];

  return (
    <div className="services-shell">
      <Seo
        title="Services diocésains — Archidiocèse de Lomé"
        description="Retrouvez les services de pastorale, de formation et d’accompagnement du diocèse de Lomé."
      />
      <Navbar />

      <ServiceHero
        title="Services diocésains"
        subtitle="Au service du peuple de Dieu"
        intro="Retrouvez les équipes, les missions et les coordonnées des services de l’Archidiocèse de Lomé."
      />
      <main id="contenu" className="service-wrap directory">
        <div className="mb-4"><BackButton /></div>
        <div className="directory-head">
          <h2>Trouver un service</h2>
          <label>
            <Search size={18} />
            <input
              type="search"
              aria-label="Rechercher un service"
              placeholder="Liturgie, famille, enseignement…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
        </div>
        <div className="directory-filters" role="group" aria-label="Catégories">
          {tabs.map((t) => (
            <button
              type="button"
              key={t}
              aria-pressed={t === active}
              onClick={() => setActive(t)}
            >
              {t}
            </button>
          ))}
        </div>
        <p role="status" className="text-sm my-5 text-slate-600">
          {filtered.length} service{filtered.length !== 1 ? "s" : ""}
        </p>
        {!filtered.length && (
          <button
            className="service-link"
            onClick={() => {
              setQuery("");
              setActive("Tous");
            }}
          >
            Effacer la recherche et les filtres
          </button>
        )}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((s) => (
            <ServiceCardItem key={s.id} service={s} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
};
export default ServicesDiocesainsPage;
