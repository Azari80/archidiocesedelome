import SectionPage from "@/components/SectionPage";
import { servicesData } from "@/data/diocese";
import { HeroBanner, SectionTitle, PeopleGrid } from "@/components/services/ServiceBlocks";
import img from "@/assets/services/jeunes.webp";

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
      <HeroBanner image={img} alt="Jeunes catholiques" />
      <section>
        <SectionTitle kicker="Responsables">Coordination diocésaine</SectionTitle>
        <PeopleGrid people={j.members} cols={2} />
      </section>
    </SectionPage>
  );
};

export default PastoraleJeunesPage;
