import SectionPage from "@/components/SectionPage";
import { servicesData } from "@/data/diocese";
import { HeroBanner, SectionTitle, PeopleGrid } from "@/components/services/ServiceBlocks";
import img from "@/assets/services/vocations.webp";

const VocationsPage = () => {
  const v = servicesData.pastorales.sections.find((x) => x.title.includes("vocations"))!;
  return (
    <SectionPage
      title="Pastorale des vocations"
      subtitle="Éveil et discernement"
      intro={v.desc}
      breadcrumbs={[
        { label: "Archidiocèse", href: "/archidiocese/histoire" },
        { label: "Services diocésains", href: "/archidiocese/services" },
        { label: "Vocations" },
      ]}
    >
      <HeroBanner image={img} alt="Séminariste en prière" />
      <section>
        <SectionTitle kicker="Équipe">Responsables diocésains</SectionTitle>
        <PeopleGrid people={v.members} cols={3} />
      </section>
    </SectionPage>
  );
};

export default VocationsPage;
