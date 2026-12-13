import SectionPage from "@/components/services/ServicePage";
import InstitutionDirectory, { institutionEntry } from "@/components/services/InstitutionDirectory";
import { SectionTitle } from "@/components/services/ServiceBlocks";
import { oeuvresData } from "@/data/diocese";

const SecretariatsGenerauxPage = () => (
  <SectionPage
    title="Secrétariats généraux & autres institutions"
    subtitle="Au service de la vie diocésaine"
    intro="Les secrétariats des conseils diocésains et les institutions associées articulent la mission pastorale et l'accompagnement des fidèles, des mouvements et des œuvres."
    breadcrumbs={[
      { label: "Archidiocèse", href: "/archidiocese/histoire" },
      { label: "Services diocésains", href: "/archidiocese/services" },
      { label: "Secrétariats généraux" },
    ]}
  >

    <SectionTitle kicker="Organisation">Conseils, secrétariats et institutions</SectionTitle>
    <InstitutionDirectory groups={oeuvresData.map(cat => ({ title: cat.category, items: cat.items.map(institutionEntry) }))} />
  </SectionPage>
);

export default SecretariatsGenerauxPage;
