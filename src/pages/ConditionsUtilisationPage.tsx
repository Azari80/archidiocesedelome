import SectionPage from "@/components/SectionPage";
import Seo from "@/components/Seo";

const LAST_UPDATE = "octobre 2026";

const sections: { title: string; paragraphs: string[]; list?: string[] }[] = [
  {
    title: "1. Mentions et éditeur",
    paragraphs: [
      "Le présent site (archidiocesedelome.tg) est édité par l'Archidiocèse de Lomé — Archevêché de Lomé, 561 rue Aniko Palako, 1 BP 348 Lomé, Togo.",
      "Courriel : archlom@yahoo.fr — Téléphones : (00228) 22 21 22 72 / 22 21 82 00.",
    ],
  },
  {
    title: "2. Objet",
    paragraphs: [
      "Les présentes conditions d'utilisation ont pour objet de définir les modalités d'accès et d'usage du site officiel de l'Archidiocèse de Lomé. Tout visiteur qui navigue sur le site est réputé les accepter sans réserve.",
    ],
  },
  {
    title: "3. Nature du site",
    paragraphs: [
      "Le site a une finalité d'information, pastorale, liturgique et culturelle. Il présente notamment l'actualité diocésaine, l'agenda des célébrations et événements, les paroisses, les services diocésains ainsi qu'un centre média (galerie photos, vidéos, documents et médiathèque).",
      "Les informations publiées le sont à titre indicatif et peuvent évoluer. Les horaires de messes, lieux et programmes annoncés doivent, en cas de doute, être confirmés auprès de la paroisse ou de l'Archevêché.",
    ],
  },
  {
    title: "4. Propriété intellectuelle",
    paragraphs: [
      "L'ensemble des contenus du site (textes, photographies, vidéos, documents, armoiries, logos, identité visuelle) est la propriété de l'Archidiocèse de Lomé ou de leurs auteurs respectifs, et est protégé par le droit d'auteur.",
      "Toute reproduction, diffusion, modification ou exploitation commerciale, totale ou partielle, sans autorisation écrite préalable est interdite. La citation courte avec mention de la source et lien vers la page d'origine est autorisée, notamment à des fins pastorales ou de presse.",
    ],
  },
  {
    title: "5. Liens hypertextes",
    paragraphs: [
      "Le site peut contenir des liens vers des sites externes (institutions de l'Église, plateformes de diffusion, partenaires). L'Archidiocèse de Lomé n'exerce aucun contrôle sur ces sites et décline toute responsabilité quant à leur contenu.",
      "La mise en place d'un lien vers le présent site est autorisée, sous réserve qu'il ouvre une nouvelle fenêtre et ne porte pas atteinte à l'image de l'Archidiocèse.",
    ],
  },
  {
    title: "6. Disponibilité et responsabilité",
    paragraphs: [
      "Nous nous efforçons d'assurer l'exactitude et la disponibilité du site. Toutefois, la diffusion peut être interrompue, notamment pour opérations de maintenance ou cas de force majeure, sans que notre responsabilité puisse être engagée.",
      "La responsabilité de l'Archidiocèse de Lomé ne saurait être engagée en cas de dommage indirect résultant de l'utilisation du site, ni en cas d'interprétation erronée des contenus qui y sont publiés.",
    ],
  },
  {
    title: "7. Espace d'administration",
    paragraphs: [
      "L'espace d'administration du site est strictement réservé aux personnes autorisées par l'Archevêché de Lomé. Toute tentative d'accès non autorisé, d'altération des contenus ou de perturbation du fonctionnement du site est interdite et pourra donner lieu à des poursuites conformément à la législation togolaise applicable.",
    ],
  },
  {
    title: "8. Données personnelles",
    paragraphs: [
      "Le traitement des données à caractère personnel est décrit dans notre Politique de confidentialité, disponible sur le site.",
    ],
  },
  {
    title: "9. Droit applicable et juridiction",
    paragraphs: [
      "Les présentes conditions d'utilisation sont soumises au droit togolais. En cas de litige, et à défaut de résolution amiable, les tribunaux compétents de Lomé (Togo) seront seuls saisis.",
    ],
  },
  {
    title: "10. Modifications",
    paragraphs: [
      "L'Archidiocèse de Lomé se réserve le droit de modifier à tout moment les présentes conditions d'utilisation. La version applicable est celle en vigueur et accessible sur cette page à la date de consultation du site.",
    ],
  },
];

const ConditionsUtilisationPage = () => (
  <SectionPage
    title="Conditions d'utilisation"
    subtitle="Mentions légales et règles d'usage"
    intro="Les présentes conditions définissent les règles d'accès et d'usage du site officiel de l'Archidiocèse de Lomé. Leur consultation vaut acceptation."
    breadcrumbs={[
      { label: "Accueil", href: "/" },
      { label: "Conditions d'utilisation" },
    ]}
  >
    <Seo
      title="Conditions d'utilisation — Archidiocèse de Lomé"
      description="Conditions d'utilisation du site officiel de l'Archidiocèse de Lomé : mentions, propriété intellectuelle, liens, responsabilité et droit applicable."
      type="website"
    />
    <div className="prose-justify space-y-10 text-foreground/85">
      <p className="text-sm text-muted-foreground">
        Dernière mise à jour : {LAST_UPDATE}
      </p>
      {sections.map((s) => (
        <section key={s.title}>
          <h2 className="font-serif text-xl md:text-2xl font-bold text-foreground mb-3">{s.title}</h2>
          <div className="space-y-3">
            {s.paragraphs.map((p, i) => (
              <p key={i} className="leading-relaxed">{p}</p>
            ))}
            {s.list && (
              <ul className="list-disc pl-5 space-y-2 leading-relaxed">
                {s.list.map((li, i) => (
                  <li key={i}>{li}</li>
                ))}
              </ul>
            )}
          </div>
        </section>
      ))}
    </div>
  </SectionPage>
);

export default ConditionsUtilisationPage;
