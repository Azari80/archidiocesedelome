import SectionPage from "@/components/SectionPage";
import { officeLiturgie } from "@/data/diocese";
import { HeroBanner, SectionTitle, PeopleGrid } from "@/components/services/ServiceBlocks";
import { Music2, MapPin } from "lucide-react";
import img from "@/assets/services/liturgie.jpg";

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

    <section className="rounded-2xl bg-navy-dark text-primary-foreground p-7 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 gold-gradient" />
      <div className="flex items-start gap-5">
        <div className="w-14 h-14 rounded-full gold-gradient flex items-center justify-center flex-shrink-0">
          <Music2 className="w-7 h-7 text-navy-dark" />
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-gold-light mb-2">Sacristie centrale</p>
          <h2 className="font-serif text-xl md:text-2xl font-bold mb-2">{officeLiturgie.sacristie.title}</h2>
          <p className="text-primary-foreground/80 mb-3">{officeLiturgie.sacristie.description}</p>
          <p className="inline-flex items-center gap-2 text-sm text-gold-light"><MapPin className="w-4 h-4" /> {officeLiturgie.sacristie.contact}</p>
        </div>
      </div>
    </section>
  </SectionPage>
);

export default LiturgiePage;
