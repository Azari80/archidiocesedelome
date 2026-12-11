import SectionPage from "@/components/SectionPage";
import { HeroBanner, SectionTitle } from "@/components/services/ServiceBlocks";
import { Globe2 } from "lucide-react";
import img from "@/assets/services/missions.webp";

const zones = [
  { region: "Afrique", responsable: "R.P. Clément Asser MENSAH" },
  { region: "France · Corse · Guadeloupe", responsable: "R.P. Gilbert ADJASSOU" },
  { region: "Italie", responsable: "R.P. Cyprien AKLI" },
  { region: "Allemagne", responsable: "R.P. Emmanuel LOSSOU" },
  { region: "USA & Canada", responsable: "R.P. Félicien HOUNDJAME" },
];

const MissionEtrangerPage = () => (
  <SectionPage
    title="Coordination des prêtres en mission à l'étranger"
    subtitle="Une présence togolaise dans le monde"
    intro="L'Archidiocèse de Lomé maintient un lien fraternel avec les prêtres togolais en mission à travers le monde. Une coordination régionale assure ce lien et la communion ecclésiale."
    breadcrumbs={[
      { label: "Archidiocèse", href: "/archidiocese/histoire" },
      { label: "Services diocésains", href: "/archidiocese/services" },
      { label: "Mission à l'étranger" },
    ]}
  >
    <HeroBanner image={img} alt="Mission à l'étranger" />

    <SectionTitle kicker="Coordination">Responsables par région</SectionTitle>
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {zones.map((z) => (
        <article key={z.region} className="group rounded-2xl bg-card border border-border p-6 card-hover relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-gold/10 -mr-10 -mt-10 transition-transform group-hover:scale-125" />
          <div className="relative">
            <div className="w-12 h-12 rounded-xl bg-gold/15 flex items-center justify-center mb-4">
              <Globe2 className="w-6 h-6 text-gold-dark" />
            </div>
            <h3 className="font-serif text-lg font-bold text-foreground mb-1">{z.region}</h3>
            <div className="w-10 h-0.5 gold-gradient mb-3" />
            <p className="text-sm text-gold-dark font-semibold">{z.responsable}</p>
          </div>
        </article>
      ))}
    </div>
  </SectionPage>
);

export default MissionEtrangerPage;
