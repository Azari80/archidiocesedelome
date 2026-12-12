import SectionPage from "@/components/SectionPage";
import { servicesData } from "@/data/diocese";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { HeroBanner, SectionTitle, PeopleGrid } from "@/components/services/ServiceBlocks";
import img from "@/assets/services/sante.webp";

const SantePage = () => {
  const s = servicesData.sante;
  // Split: aumôniers vs équipe santé des prêtres
  const equipePretres = [
    { name: "R.P. Boniface SEGBEDJI", role: "Délégué épiscopal — Santé des prêtres" },
    { name: "R.P. Robert KPOMADA", role: "Membre — Équipe santé des prêtres" },
    { name: "R.P. Melchisédech KOUMAZAN", role: "Membre — Équipe santé des prêtres" },
  ];
  return (
    <SectionPage
      title={s.title}
      subtitle="Auprès des malades et des soignants"
      intro={s.description}
      breadcrumbs={[
        { label: "Archidiocèse", href: "/archidiocese/histoire" },
        { label: "Services diocésains", href: "/archidiocese/services" },
        { label: "Santé" },
      ]}
    >
      <HeroBanner image={img} alt="Pastorale de la santé" />

      <section className="mb-10">
        <SectionTitle kicker="Aumôneries hospitalières">Équipe diocésaine</SectionTitle>
        <PeopleGrid people={s.members} cols={2} />
      </section>

      <section>
        <SectionTitle kicker="Fraternité sacerdotale">Santé des prêtres</SectionTitle>
        <Accordion type="single" collapsible className="rounded-2xl bg-card border border-border overflow-hidden">
          <AccordionItem value="equipe" className="border-0">
            <AccordionTrigger className="px-5 md:px-6 hover:no-underline text-left">
              <span className="font-serif font-semibold text-foreground">Équipe chargée de la santé des prêtres</span>
            </AccordionTrigger>
            <AccordionContent className="px-5 md:px-6 pb-5">
              <PeopleGrid people={equipePretres} cols={3} />
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>
    </SectionPage>
  );
};

export default SantePage;
