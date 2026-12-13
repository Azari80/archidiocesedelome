import SectionPage from "@/components/services/ServicePage";
import { servicesData } from "@/data/diocese";
import { SectionTitle, PeopleGrid } from "@/components/services/ServiceBlocks";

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
      <section>
        <SectionTitle kicker="Responsables">Équipe diocésaine</SectionTitle>
        <PeopleGrid people={fam.members} cols={2} />
      </section>
    </SectionPage>
  );
};

export default PastoraleFamillePage;
