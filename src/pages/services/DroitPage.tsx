import SectionPage from "@/components/SectionPage";
import { servicesData } from "@/data/diocese";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { HeroBanner, SectionTitle, PeopleGrid } from "@/components/services/ServiceBlocks";
import img from "@/assets/services/droit.webp";

const DroitPage = () => {
  const s = servicesData.droit;
  return (
    <SectionPage
      title={s.title}
      subtitle="Chancellerie & Tribunaux"
      intro={s.description}
      breadcrumbs={[
        { label: "Archidiocèse", href: "/archidiocese/histoire" },
        { label: "Services diocésains", href: "/archidiocese/services" },
        { label: "Service du droit" },
      ]}
    >
      <HeroBanner image={img} alt="Code de droit canonique" />

      <section className="mb-12">
        <SectionTitle kicker="Organes">Instances juridiques</SectionTitle>
        <Accordion type="single" collapsible className="rounded-2xl bg-card border border-border divide-y divide-border overflow-hidden">
          {s.organes.map((o) => (
            <AccordionItem key={o.title} value={o.title} className="border-0">
              <AccordionTrigger className="px-5 md:px-6 hover:no-underline text-left">
                <span className="font-serif font-semibold text-foreground">{o.title}</span>
              </AccordionTrigger>
              <AccordionContent className="px-5 md:px-6 text-sm text-muted-foreground leading-relaxed">
                {o.desc}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <section>
        <SectionTitle kicker="Responsables">Équipe</SectionTitle>
        <PeopleGrid people={s.members} cols={2} />
      </section>
    </SectionPage>
  );
};

export default DroitPage;
