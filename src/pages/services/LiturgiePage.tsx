import SectionPage from "@/components/SectionPage";
import { officeLiturgie } from "@/data/diocese";
import { HeroBanner, SectionTitle, PeopleGrid } from "@/components/services/ServiceBlocks";
import { Music2 } from "lucide-react";
import img from "@/assets/services/liturgie.webp";

const LiturgiePage = () => (
  <SectionPage
    title="Service de la liturgie et de la musique sacrée"
    subtitle="La beauté qui élève vers Dieu"
    intro={officeLiturgie.description}
    breadcrumbs={[
      { label: "Archidiocèse", href: "/archidiocese/histoire" },
      { label: "Services diocésains", href: "/archidiocese/services" },
      { label: "Liturgie & musique sacrée" },
    ]}
  >
    <HeroBanner image={img} alt="Autel et liturgie" />

    <section className="mb-10">
      <SectionTitle kicker="Cérémoniaires">Équipe liturgique</SectionTitle>
      <PeopleGrid people={officeLiturgie.members} cols={2} />
    </section>

    {/* Bandeau spirituel premium */}
    <section className="relative rounded-2xl overflow-hidden p-8 md:p-12 text-center bg-ivory border border-gold-light/40 shadow-md">
      <div className="absolute inset-0 opacity-30 pointer-events-none" style={{ background: "radial-gradient(circle at 50% 0%, hsl(var(--gold) / 0.25), transparent 70%)" }} />
      <div className="absolute top-0 left-0 right-0 h-px gold-gradient" />
      <div className="absolute bottom-0 left-0 right-0 h-px gold-gradient opacity-50" />
      <div className="relative">
        <div className="w-14 h-14 mx-auto mb-5 rounded-full gold-gradient flex items-center justify-center shadow-lg">
          <Music2 className="w-7 h-7 text-navy-dark" />
        </div>
        <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-gold-dark mb-4">Cantate Domino canticum novum</p>
        <p className="font-serif text-xl md:text-2xl lg:text-3xl text-foreground italic leading-relaxed max-w-3xl mx-auto">
          « Chantez au Seigneur un chant nouveau, car il a fait des merveilles. »
        </p>
        <p className="text-sm text-muted-foreground mt-4">— Psaume 98, 1</p>
        <div className="w-12 h-0.5 gold-gradient mx-auto mt-6" />
      </div>
    </section>
  </SectionPage>
);

export default LiturgiePage;
