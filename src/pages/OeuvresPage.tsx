import SectionPage from "@/components/SectionPage";
import { oeuvresData } from "@/data/diocese";
import { useMemo, useState } from "react";
import { Search, ChevronDown } from "lucide-react";
import { HeroBanner } from "@/components/services/ServiceBlocks";
import oeuvresBanner from "@/assets/organisation/oeuvres.webp";

const OeuvresPage = () => {
  const [q, setQ] = useState("");
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const filtered = useMemo(() => {
    if (!q.trim()) return oeuvresData;
    const lower = q.toLowerCase();
    return oeuvresData
      .map((g) => ({ ...g, items: g.items.filter((i) => i.toLowerCase().includes(lower)) }))
      .filter((g) => g.items.length > 0);
  }, [q]);

  return (
    <SectionPage
      title="Œuvres, Aumôneries & Institutions"
      subtitle="Vie de l'Église à Lomé"
      intro="Au-delà des paroisses, l'Archidiocèse de Lomé soutient une mosaïque d'œuvres, d'aumôneries, de centres spirituels et d'institutions au service du Peuple de Dieu."
      breadcrumbs={[
        { label: "Archidiocèse", href: "/archidiocese/histoire" },
        { label: "Œuvres, Aumôneries & Institutions" },
      ]}
    >
      <HeroBanner image={oeuvresBanner} alt="Œuvres, Aumôneries & Institutions de l'Archidiocèse de Lomé" />

      <div className="mb-6 relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Rechercher une œuvre, une aumônerie…"
          className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-gold-light/50"
        />
      </div>

      <div className="space-y-3">
        {filtered.map((g, i) => {
          const isOpen = openIdx === i || q.trim().length > 0;
          return (
            <article key={g.category} className="rounded-2xl bg-card border border-border overflow-hidden">
              <button
                onClick={() => setOpenIdx(isOpen && openIdx === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-5 md:px-7 py-5 text-left hover:bg-gold/5 transition-colors"
                aria-expanded={isOpen}
              >
                <div>
                  <h2 className="font-serif text-lg md:text-xl font-bold text-foreground">{g.category}</h2>
                  <p className="text-xs text-muted-foreground mt-1">{g.items.length} entrée{g.items.length > 1 ? "s" : ""}</p>
                </div>
                <ChevronDown className={`w-5 h-5 text-gold-dark flex-shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} />
              </button>
              {isOpen && (
                <div className="px-5 md:px-7 pb-6 border-t border-border animate-fade-in">
                  <ul className="grid sm:grid-cols-2 gap-2 mt-4">
                    {g.items.map((it) => (
                      <li key={it} className="text-sm text-foreground/85 leading-relaxed flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold-dark flex-shrink-0 mt-2" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          );
        })}
        {filtered.length === 0 && (
          <p className="text-center text-muted-foreground italic py-12">Aucun résultat pour cette recherche.</p>
        )}
      </div>
    </SectionPage>
  );
};

export default OeuvresPage;
