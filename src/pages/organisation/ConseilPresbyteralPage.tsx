import SectionPage from "@/components/SectionPage";
import { conseilPresbyteral } from "@/data/diocese";
import { useMemo, useState } from "react";
import { Search, Crown } from "lucide-react";
import { HeroBanner } from "@/components/services/ServiceBlocks";
import img from "@/assets/organisation/conseil-presbyteral.webp";
import { useConseilPresbyteral } from '@/hooks/useConseilPresbyteral';
import { CouncilComposition } from '@/components/conseil/CouncilComposition';

const ConseilPresbyteralPage = () => {
  const published = useConseilPresbyteral();
  const [q, setQ] = useState("");
  const filtered = useMemo(
    () =>
      conseilPresbyteral.members.filter((m) =>
        (m.name + " " + m.role + " " + m.zone).toLowerCase().includes(q.toLowerCase())
      ),
    [q]
  );

  if (published.data) return <SectionPage title="Conseil presbytéral" breadcrumbs={[{label:'Organisation',href:'/archidiocese/organisation'},{label:'Conseil presbytéral'}]}><HeroBanner image={img} alt="Conseil presbytéral"/><CouncilComposition data={published.data}/></SectionPage>;
  return (
    <SectionPage
      title="Conseil presbytéral"
      subtitle="Représentation du presbyterium"
      intro={conseilPresbyteral.description}
      breadcrumbs={[
        { label: "Archidiocèse", href: "/archidiocese/histoire" },
        { label: "Organisation", href: "/archidiocese/organisation" },
        { label: "Conseil presbytéral" },
      ]}
    >
      <HeroBanner image={img} alt="Conseil presbytéral" />
      {/* Président */}
      <section className="mb-10 rounded-2xl bg-card border border-gold-light/40 p-6 md:p-8 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 gold-gradient" />
        <div className="flex items-start gap-5">
          <div className="w-14 h-14 rounded-full gold-gradient flex items-center justify-center flex-shrink-0">
            <Crown className="w-7 h-7 text-navy-dark" />
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-gold-dark mb-1">Président</p>
            <h2 className="font-serif text-xl md:text-2xl font-bold text-foreground">
              {conseilPresbyteral.president.name}
            </h2>
            <p className="text-muted-foreground text-sm mt-1">{conseilPresbyteral.president.role}</p>
          </div>
        </div>
      </section>

      {/* Recherche */}
      <div className="mb-5 relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Rechercher un membre…"
          className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-gold-light/50"
        />
      </div>

      {/* Tableau premium */}
      <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-navy-dark text-primary-foreground">
              <tr>
                <th className="text-left px-5 py-3 font-semibold tracking-wider text-xs uppercase">Nom</th>
                <th className="text-left px-5 py-3 font-semibold tracking-wider text-xs uppercase">Fonction</th>
                <th className="text-left px-5 py-3 font-semibold tracking-wider text-xs uppercase">Doyenné / Représentation</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((m, i) => (
                <tr key={i} className="border-t border-border hover:bg-gold/5 transition-colors">
                  <td className="px-5 py-4 font-medium text-foreground">{m.name}</td>
                  <td className="px-5 py-4 text-muted-foreground">{m.role}</td>
                  <td className="px-5 py-4 text-muted-foreground">{m.zone}</td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={3} className="px-5 py-8 text-center text-muted-foreground italic">
                    Aucun membre trouvé.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </SectionPage>
  );
};

export default ConseilPresbyteralPage;
