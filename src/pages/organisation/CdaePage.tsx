import SectionPage from "@/components/SectionPage";
import { cdae } from "@/data/diocese";
import { User, Crown, Wallet, MapPin } from "lucide-react";
import { HeroBanner } from "@/components/services/ServiceBlocks";
import img from "@/assets/organisation/cdae.webp";

const CdaePage = () => (
  <SectionPage
    title="Conseil Diocésain pour les Affaires Économiques"
    subtitle="CDAE"
    intro={cdae.description}
    breadcrumbs={[
      { label: "Archidiocèse", href: "/archidiocese/histoire" },
      { label: "Organisation", href: "/archidiocese/organisation" },
      { label: "CDAE" },
    ]}
  >
    <HeroBanner image={img} alt="Conseil Diocésain pour les Affaires Économiques" />
    {/* Président */}
    <section className="mb-10 rounded-2xl bg-card border border-gold-light/40 p-6 md:p-8 shadow-sm relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 gold-gradient" />
      <div className="flex items-start gap-5">
        <div className="w-14 h-14 rounded-full gold-gradient flex items-center justify-center flex-shrink-0">
          <Crown className="w-7 h-7 text-navy-dark" />
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-gold-dark mb-1">Président</p>
          <h2 className="font-serif text-xl md:text-2xl font-bold text-foreground">{cdae.president.name}</h2>
          <p className="text-muted-foreground text-sm mt-1">{cdae.president.role}</p>
        </div>
      </div>
    </section>

    {/* Membres */}
    <section className="mb-14">
      <h2 className="font-serif text-2xl font-bold text-foreground mb-2">Membres</h2>
      <div className="w-12 h-0.5 gold-gradient mb-6" />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {cdae.members.map((m, i) => (
          <article key={i} className="rounded-2xl bg-card border border-border p-6 card-hover">
            <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mb-4">
              <User className="w-6 h-6 text-gold-dark" />
            </div>
            <h3 className="font-serif font-semibold text-foreground">{m.name}</h3>
            <p className="text-sm text-gold-dark mt-1">{m.role}</p>
          </article>
        ))}
      </div>
    </section>

    {/* Économat */}
    <section className="rounded-2xl bg-navy-dark text-primary-foreground p-7 md:p-9 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 gold-gradient" />
      <div className="flex items-start gap-5 mb-6">
        <div className="w-14 h-14 rounded-full gold-gradient flex items-center justify-center flex-shrink-0">
          <Wallet className="w-7 h-7 text-navy-dark" />
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-gold-light mb-2">Service rattaché</p>
          <h3 className="font-serif text-xl md:text-2xl font-bold">{cdae.economat.title}</h3>
          <p className="text-primary-foreground/75 mt-2">{cdae.economat.description}</p>
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-3 mb-5">
        {cdae.economat.members.map((m, i) => (
          <div key={i} className="rounded-xl bg-primary-foreground/5 border border-primary-foreground/10 p-4">
            <p className="font-serif font-semibold text-primary-foreground">{m.name}</p>
            <p className="text-xs text-gold-light mt-1">{m.role}</p>
          </div>
        ))}
      </div>

      <p className="inline-flex items-center gap-2 text-sm text-gold-light">
        <MapPin className="w-4 h-4" /> {cdae.economat.contact}
      </p>
    </section>
  </SectionPage>
);

export default CdaePage;
