import { directeurCentreChrist } from "@/data/diocese";
import SectionPage from "@/components/SectionPage";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { HeroBanner, SectionTitle } from "@/components/services/ServiceBlocks";
import img from "@/assets/services/oeuvres.jpg";

type Oeuvre = { title: string; lead?: string; desc?: string };

const groups: { title: string; items: Oeuvre[] }[] = [
  {
    title: "Directions diocésaines",
    items: [
      { title: "Direction Diocésaine de l'Enseignement Catholique", lead: "R.P. Ambroise Marie MENSAH" },
      { title: "Direction Diocésaine des Œuvres", lead: "R.P. Robert KPOMADA" },
      { title: "Direction Diocésaine des Œuvres Pontificales Missionnaires (OPM)", lead: "R.P. Isidore SASSOU" },
      { title: "Direction Diocésaine de l'Enseignement Religieux", lead: "R.P. Martin APETOH" },
    ],
  },
  {
    title: "Séminaires & Formation",
    items: [
      { title: "Université Catholique de l'Afrique de l'Ouest (UCAO-UUT)", lead: "R.P. Charles KUZO — Secrétaire Général" },
      { title: "Grand Séminaire Interdiocésain Saint Jean-Paul II / Lomé", lead: "RR.PP. René TETEGAN-BENISSAN, Crépin KEGUE — R.P. Didier AKPLE, Économe" },
      { title: "Séminaire Propédeutique Saint Paul / Notsé", lead: "R.P. Honoré TSROKPO, Recteur" },
      { title: "Petit Séminaire Saint Pie X / Agoè-Nyivé", lead: "R.P. Germain Antoine SACHY, Recteur" },
      { title: "Institut de Pédagogie Religieuse Saint Paul", lead: "R.P. Jean Prosper AGBAGNON (SVD), Recteur" },
      { title: "Collège Saint Joseph", lead: "R.P. Sébastien BOCCOVI, Recteur" },
    ],
  },
  {
    title: "Centres & Sanctuaires",
    items: [
      { title: "Centre Catéchétique « Parole et Vie »", lead: "R.P. Denis-Alain AHIADZIPE" },
      { title: "Centre Christ Rédempteur", lead: directeurCentreChrist },
      { title: "Sanctuaire Notre-Dame des Sept Douleurs / Kovié", lead: "R.P. Joseph DZOKPE, Recteur" },
      { title: "Ermitage Saint Benoît", lead: "R.P. Antoine FADIKPE" },
      { title: "Maison Mgr Dosseh-Anyron", lead: "R.P. Gaston AMOUZOU, Modérateur" },
      { title: "Foyer sacerdotal", lead: "R.P. Séverin GAKPE" },
    ],
  },
  {
    title: "Communications",
    items: [
      { title: "Télévision Catholique TV Spes", lead: "R.P. Gustave SANVEE" },
      { title: "Bureau National de la Bible (BU.NA.B.)", lead: "R.P. Placide TEFE" },
    ],
  },
];

const OeuvresDiocesainesPage = () => (
  <SectionPage
    title="Œuvres diocésaines"
    subtitle="Le rayonnement institutionnel de l'Église à Lomé"
    intro="L'Archidiocèse anime un large réseau d'œuvres au service de l'éducation, de la formation, de la santé, de la liturgie et de la solidarité. Découvrez ici les principales institutions diocésaines."
    breadcrumbs={[
      { label: "Archidiocèse", href: "/archidiocese/histoire" },
      { label: "Services diocésains", href: "/archidiocese/services" },
      { label: "Œuvres diocésaines" },
    ]}
  >
    <HeroBanner image={img} alt="Église catholique" />

    <SectionTitle kicker="Institutions">Grandes œuvres et directions</SectionTitle>
    <Accordion type="multiple" className="space-y-3">
      {groups.map((g) => (
        <AccordionItem key={g.title} value={g.title} className="rounded-2xl bg-card border border-border overflow-hidden">
          <AccordionTrigger className="px-5 md:px-6 hover:no-underline text-left">
            <span className="font-serif font-semibold text-foreground">{g.title}</span>
          </AccordionTrigger>
          <AccordionContent className="px-5 md:px-6 pb-5">
            <div className="grid sm:grid-cols-2 gap-3">
              {g.items.map((it) => (
                <div key={it.title} className="p-4 rounded-xl bg-ivory border border-border">
                  <p className="font-serif font-semibold text-foreground text-sm leading-snug">{it.title}</p>
                  {it.lead && <p className="text-xs text-gold-dark mt-1.5">{it.lead}</p>}
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  </SectionPage>
);

export default OeuvresDiocesainesPage;
