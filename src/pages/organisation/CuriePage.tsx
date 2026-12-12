import SectionPage from "@/components/SectionPage";
import { curieDiocesaine } from "@/data/diocese";
import { User } from "lucide-react";
import { HeroBanner } from "@/components/services/ServiceBlocks";
import img from "@/assets/organisation/curie.webp";

const CuriePage = () => (
  <SectionPage
    title="Curie diocésaine"
    subtitle="Au service de l'Archevêque"
    intro="La Curie diocésaine regroupe les organismes et personnes qui assistent l'Archevêque dans le gouvernement pastoral et administratif de l'Archidiocèse de Lomé."
    breadcrumbs={[
      { label: "Archidiocèse", href: "/archidiocese/histoire" },
      { label: "Organisation", href: "/archidiocese/organisation" },
      { label: "Curie diocésaine" },
    ]}
  >
    <HeroBanner image={img} alt="Curie diocésaine" />
    <div className="space-y-12">
      {curieDiocesaine.map((sec) => (
        <section key={sec.title}>
          <header className="mb-6">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-2">{sec.title}</h2>
            <div className="w-12 h-0.5 gold-gradient mb-3" />
            {sec.description && <p className="text-muted-foreground leading-relaxed">{sec.description}</p>}
          </header>

          {sec.members && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {sec.members.map((m, i) => (
                <article
                  key={i}
                  className="group rounded-2xl bg-card border border-border p-6 card-hover"
                >
                  <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
                    <User className="w-7 h-7 text-gold-dark" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-foreground mb-1">{m.name}</h3>
                  <p className="text-sm text-gold-dark font-medium">{m.role}</p>
                  {m.contact && <p className="text-xs text-muted-foreground mt-2">{m.contact}</p>}
                </article>
              ))}
            </div>
          )}
        </section>
      ))}
    </div>
  </SectionPage>
);

export default CuriePage;
