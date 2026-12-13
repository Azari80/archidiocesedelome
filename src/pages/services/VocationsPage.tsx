import SectionPage from "@/components/services/ServicePage";
import { servicesData } from "@/data/diocese";
import { SectionTitle, PeopleGrid } from "@/components/services/ServiceBlocks";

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
      <section>
        <SectionTitle kicker="Équipe">Responsables diocésains</SectionTitle>
        <PeopleGrid people={v.members} cols={3} />
      </section>
    </SectionPage>
  );
};

export default VocationsPage;
