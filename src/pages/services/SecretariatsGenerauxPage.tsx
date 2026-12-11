import SectionPage from "@/components/SectionPage";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { HeroBanner, SectionTitle } from "@/components/services/ServiceBlocks";
import { oeuvresData } from "@/data/diocese";
import img from "@/assets/services/secretariats.webp";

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
    <HeroBanner image={img} alt="Bibles et registres" />

    <SectionTitle kicker="Organisation">Conseils, secrétariats et institutions</SectionTitle>
    <Accordion type="multiple" className="space-y-3">
      {oeuvresData.map((cat) => (
        <AccordionItem key={cat.category} value={cat.category} className="rounded-2xl bg-card border border-border overflow-hidden">
          <AccordionTrigger className="px-5 md:px-6 hover:no-underline text-left">
            <span className="font-serif font-semibold text-foreground">{cat.category}</span>
          </AccordionTrigger>
          <AccordionContent className="px-5 md:px-6 pb-5">
            <ul className="space-y-2 text-sm text-muted-foreground">
              {cat.items.map((it, i) => (
                <li key={i} className="pl-4 border-l-2 border-gold-light/40 leading-relaxed">{it}</li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  </SectionPage>
);

export default SecretariatsGenerauxPage;
