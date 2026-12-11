import SectionPage from "@/components/SectionPage";
import { HeroBanner, SectionTitle, PeopleGrid } from "@/components/services/ServiceBlocks";
import img from "@/assets/services/ecole.webp";

const EnseignementCatholiquePage = () => {
  const team = [
    { name: "R.P. Ambroise Marie MENSAH", role: "Directeur Diocésain de l'Enseignement Catholique" },
    { name: "R.P. Martin APETOH", role: "Directeur Diocésain de l'Enseignement Religieux" },
  ];
  return (
    <SectionPage
      title="Enseignement catholique"
      subtitle="Éduquer pour la vie"
      intro="La Direction Diocésaine de l'Enseignement Catholique anime, coordonne et accompagne les écoles, collèges et lycées catholiques de l'Archidiocèse, au service d'une éducation intégrale et chrétienne."
      breadcrumbs={[
        { label: "Archidiocèse", href: "/archidiocese/histoire" },
        { label: "Services diocésains", href: "/archidiocese/services" },
        { label: "Enseignement catholique" },
      ]}
    >
      <HeroBanner image={img} alt="École catholique" />
      <section>
        <SectionTitle kicker="Direction">Responsables</SectionTitle>
        <PeopleGrid people={team} cols={2} />
      </section>
    </SectionPage>
  );
};

export default EnseignementCatholiquePage;
