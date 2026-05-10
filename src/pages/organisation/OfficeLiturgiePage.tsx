import SectionPage from "@/components/SectionPage";
import { officeLiturgie } from "@/data/diocese";
import { User, Church, MapPin } from "lucide-react";
import { HeroBanner } from "@/components/services/ServiceBlocks";
import img from "@/assets/services/liturgie.jpg";

const OfficeLiturgiePage = () => (
  <SectionPage
    title="Office de la Liturgie"
    subtitle="Beauté et fidélité du culte divin"
    intro={officeLiturgie.description}
    breadcrumbs={[
      { label: "Archidiocèse", href: "/archidiocese/histoire" },
      { label: "Organisation", href: "/archidiocese/organisation" },
      { label: "Office de la Liturgie" },
    ]}
  >
    <HeroBanner image={img} alt="Office de la Liturgie" />
    <section className="mb-12">
      <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-2">Membres</h2>
      <div className="w-12 h-0.5 gold-gradient mb-6" />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {officeLiturgie.members.map((m, i) => (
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

    <section className="rounded-2xl bg-navy-dark text-primary-foreground p-7 md:p-9 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 gold-gradient" />
      <div className="flex items-start gap-5">
        <div className="w-14 h-14 rounded-full gold-gradient flex items-center justify-center flex-shrink-0">
          <Church className="w-7 h-7 text-navy-dark" />
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-gold-light mb-2">Sacristie</p>
          <h2 className="font-serif text-xl md:text-2xl font-bold mb-2">{officeLiturgie.sacristie.title}</h2>
          <p className="text-primary-foreground/75 mb-4">{officeLiturgie.sacristie.description}</p>
          <p className="inline-flex items-center gap-2 text-sm text-gold-light">
            <MapPin className="w-4 h-4" /> {officeLiturgie.sacristie.contact}
          </p>
        </div>
      </div>
    </section>
  </SectionPage>
);

export default OfficeLiturgiePage;
