import SectionPage from "@/components/services/ServicePage";
import { SectionTitle, PeopleGrid } from "@/components/services/ServiceBlocks";

const PastoraleJeunesPretresPage = () => {
  const team = [
    { name: "R.P. Désiré KPODAR", role: "Délégué épiscopal — Jeunes prêtres" },
  ];
  return (
    <SectionPage
      title="Pastorale des jeunes prêtres"
      subtitle="Fraternité et formation continue"
      intro="Accompagnement spirituel, fraternel et intellectuel des jeunes prêtres de l'Archidiocèse, dans les premières années de leur ministère sacerdotal."
      breadcrumbs={[
        { label: "Archidiocèse", href: "/archidiocese/histoire" },
        { label: "Services diocésains", href: "/archidiocese/services" },
        { label: "Jeunes prêtres" },
      ]}
    >
      <section>
        <SectionTitle kicker="Délégation">Responsable diocésain</SectionTitle>
        <PeopleGrid people={team} cols={2} />
      </section>
    </SectionPage>
  );
};

export default PastoraleJeunesPretresPage;
