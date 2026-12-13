import SectionPage from "@/components/services/ServicePage";
import { servicesData } from "@/data/diocese";
import { SectionTitle, PeopleGrid } from "@/components/services/ServiceBlocks";

const PastoraleJeunesPage = () => {
  const j = servicesData.pastorales.sections.find((x) => x.title.includes("jeunes"))!;
  return (
    <SectionPage
      title="Pastorale des jeunes"
      subtitle="Animer · Former · Accompagner"
      intro={j.desc}
      breadcrumbs={[
        { label: "Archidiocèse", href: "/archidiocese/histoire" },
        { label: "Services diocésains", href: "/archidiocese/services" },
        { label: "Pastorale des jeunes" },
      ]}
    >
      <section>
        <SectionTitle kicker="Responsables">Coordination diocésaine</SectionTitle>
        <PeopleGrid people={j.members} cols={2} />
      </section>
    </SectionPage>
  );
};

export default PastoraleJeunesPage;
