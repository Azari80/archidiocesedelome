import SectionPage from "@/components/SectionPage";
import Seo from "@/components/Seo";

const LAST_UPDATE = "octobre 2026";

const sections: { title: string; paragraphs: string[]; list?: string[] }[] = [
  {
    title: "1. Objet",
    paragraphs: [
      "La présente politique de confidentialité décrit la manière dont l'Archidiocèse de Lomé (ci-après « nous »), responsable du site officiel archidiocesedelome.tg, collecte, utilise et protège les données à caractère personnel des visiteurs du site.",
      "Nous nous engageons à respecter la vie privée des personnes conformément à la législation togolaise applicable en matière de protection des données à caractère personnel et, dans la mesure où elle s'applique, au Règlement général sur la protection des données (RGPD) de l'Union européenne.",
    ],
  },
  {
    title: "2. Responsable du traitement",
    paragraphs: [
      "Archidiocèse de Lomé — Archevêché de Lomé, 561 rue Aniko Palako, 1 BP 348 Lomé, Togo.",
      "Courriel : archlom@yahoo.fr",
    ],
  },
  {
    title: "3. Données collectées",
    paragraphs: [
      "Selon votre usage du site, nous pouvons collecter les données suivantes :",
    ],
    list: [
      "Données de contact : nom, courriel, téléphone et contenu du message, lorsque vous utilisez le formulaire de contact ou écrivez à l'Archevêché ;",
      "Données de navigation : pages consultées, durée de visite, pays et type d'appareil, collectées de manière agrégée par Google Analytics 4 à des fins de statistiques ;",
      "Données d'administration : les membres du personnel diocésain disposant d'un accès à l'espace d'administration sont identifiés par un compte (courriel et mot de passe) nécessaire à la gestion du site.",
    ],
  },
  {
    title: "4. Finalités et bases de traitement",
    paragraphs: [
      "Les données collectées servent exclusivement à :",
    ],
    list: [
      "Répondre à vos demandes pastorales, administratives ou d'information (intérêt légitime / mesure précontractuelle) ;",
      "Mesurer l'audience du site de manière anonymisée afin de l'améliorer (consentement via cookies) ;",
      "Assurer la sécurité et le bon fonctionnement du site (intérêt légitime) ;",
      "Gérer les comptes d'administration autorisés (obligation légitime).",
    ],
  },
  {
    title: "5. Cookies et services tiers",
    paragraphs: [
      "Le site utilise des cookies strictement nécessaires à son fonctionnement ainsi que Google Analytics 4, service de mesure d'audience de Google. Ce service dépose des cookies afin d'établir des statistiques de fréquentation anonymisées (adresse IP tronquée).",
      "Les vidéos YouTube intégrées (notamment pour les célébrations en direct et les replays) sont hébergées par YouTube/Google, qui peut déposer ses propres cookies. Pour toute information, consultez les politiques de confidentialité de Google.",
      "Vous pouvez à tout moment configurer votre navigateur pour refuser les cookies ; certaines fonctionnalités du site pourraient alors être limitées.",
    ],
  },
  {
    title: "6. Durée de conservation",
    paragraphs: [
      "Les messages reçus via le formulaire de contact sont conservés le temps nécessaire au traitement de la demande, puis archivés conformément aux besoins pastoraux et administratifs de l'Archidiocèse. Les données de statistiques sont conservées au maximum 14 mois.",
    ],
  },
  {
    title: "7. Destinataires des données",
    paragraphs: [
      "Les données sont destinées uniquement au personnel autorisé de l'Archevêché de Lomé et aux prestataires techniques indispensables au fonctionnement du site (hébergement et messagerie). Elles ne sont ni vendues, ni louées, ni transmises à des tiers à des fins commerciales.",
    ],
  },
  {
    title: "8. Sécurité",
    paragraphs: [
      "Nous mettons en œuvre des mesures techniques et organisationnelles appropriées pour protéger les données contre la perte, l'accès non autorisé, la modification ou la divulgation, notamment la transmission chiffrée (HTTPS) et la limitation des accès aux seules personnes habilitées.",
    ],
  },
  {
    title: "9. Vos droits",
    paragraphs: [
      "Conformément à la réglementation applicable, vous disposez des droits d'accès, de rectification, d'effacement, de limitation, d'opposition et de portabilité de vos données, ainsi que du droit d'introduire une réclamation auprès de l'autorité de protection des données compétente (au Togo : l'IPDCP).",
      "Pour exercer ces droits, écrivez-nous à archlom@yahoo.fr. Nous répondons à toute demande dans un délai raisonnable, n'excédant pas un mois.",
    ],
  },
  {
    title: "10. Modifications",
    paragraphs: [
      "La présente politique peut être mise à jour pour tenir compte de l'évolution du site ou de la réglementation. La version en vigueur est celle publiée sur cette page, avec sa date de mise à jour.",
    ],
  },
];

const ConfidentialitePage = () => (
  <SectionPage
    title="Politique de confidentialité"
    subtitle="Protection des données personnelles"
    intro="L'Archidiocèse de Lomé attache une grande importance au respect de la vie privée des visiteurs de son site officiel. Cette page explique quelles données sont collectées, pourquoi et quels sont vos droits."
    breadcrumbs={[
      { label: "Accueil", href: "/" },
      { label: "Politique de confidentialité" },
    ]}
  >
    <Seo
      title="Politique de confidentialité — Archidiocèse de Lomé"
      description="Politique de confidentialité du site officiel de l'Archidiocèse de Lomé : données collectées, finalités, cookies, conservation et vos droits."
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

export default ConfidentialitePage;
