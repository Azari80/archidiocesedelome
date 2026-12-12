import SectionPage from "@/components/SectionPage";
import { servicesData } from "@/data/diocese";
import { HeroBanner, SectionTitle, PeopleGrid } from "@/components/services/ServiceBlocks";
import img from "@/assets/services/famille.webp";

const PastoraleFamillePage = () => {
  const fam = servicesData.pastorales.sections.find((x) => x.title.includes("famille"))!;
  return (
    <SectionPage
      title="Pastorale de la famille"
      subtitle="Accompagner foyers et fiancés"
      intro={fam.desc}
      breadcrumbs={[
        { label: "Archidiocèse", href: "/archidiocese/histoire" },
        { label: "Services diocésains", href: "/archidiocese/services" },
        { label: "Pastorale de la famille" },
      ]}
    >
      <HeroBanner image={img} alt="Famille catholique en prière" />
      <section>
        <SectionTitle kicker="Responsables">Équipe diocésaine</SectionTitle>
        <PeopleGrid people={fam.members} cols={2} />
      </section>
    </SectionPage>
  );
};

export default PastoraleFamillePage;
