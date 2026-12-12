import SectionPage from "@/components/SectionPage";
import { servicesData } from "@/data/diocese";
import { BookOpen, MapPin } from "lucide-react";
import { HeroBanner, SectionTitle, PeopleGrid } from "@/components/services/ServiceBlocks";
import img from "@/assets/services/catechese.webp";

const CatechesePage = () => {
  const s = servicesData.catechese;
  return (
    <SectionPage
      title={s.title}
      subtitle="Annoncer et approfondir la foi"
      intro={s.description}
      breadcrumbs={[
        { label: "Archidiocèse", href: "/archidiocese/histoire" },
        { label: "Services diocésains", href: "/archidiocese/services" },
        { label: "Catéchèse" },
      ]}
    >
      <HeroBanner image={img} alt="Catéchèse paroissiale" />

      <section className="rounded-2xl bg-navy-dark text-primary-foreground p-7 md:p-9 relative overflow-hidden mb-12">
        <div className="absolute top-0 left-0 right-0 h-1 gold-gradient" />
        <div className="flex items-start gap-5">
          <div className="w-14 h-14 rounded-full gold-gradient flex items-center justify-center flex-shrink-0">
            <BookOpen className="w-7 h-7 text-navy-dark" />
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-gold-light mb-2">Centre catéchétique</p>
            <h2 className="font-serif text-xl md:text-2xl font-bold mb-2">{s.centre.title}</h2>
            <p className="text-primary-foreground/80 mb-4 leading-relaxed">
              Sous la direction du <strong>R.P. Denis-Alain AHIADZIPE</strong>, le centre forme les
              catéchistes, produit du matériel pédagogique et accompagne les paroisses dans
              l'éveil et l'approfondissement de la foi.
            </p>
            <p className="inline-flex items-center gap-2 text-sm text-gold-light"><MapPin className="w-4 h-4" /> {s.centre.contact}</p>
          </div>
        </div>
      </section>

      <section>
        <SectionTitle kicker="Direction">Responsables</SectionTitle>
        <PeopleGrid people={s.members} cols={2} />
      </section>
    </SectionPage>
  );
};

export default CatechesePage;
