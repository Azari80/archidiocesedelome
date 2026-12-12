import { Link } from "react-router-dom";
import SectionPage from "@/components/SectionPage";
import ShareButtons from "@/components/ShareButtons";
import { Quote, ArrowRight } from "lucide-react";
import portrait from "@/assets/gaglo-officiel-portrait.webp";

const ArchbishopMessagePage = () => (
  <SectionPage
    title="Message de l'Archevêque"
    subtitle="Action de grâce après la prise de possession canonique"
    intro="Au lendemain de la prise de possession canonique du 30 mai 2026, Son Excellence Mgr Isaac Jogues Kodjo Agbéménya Gaglo s'adresse à l'Église-Famille de Dieu qui est à Lomé."
    breadcrumbs={[
      { label: "Archidiocèse", href: "/archidiocese/histoire" },
      { label: "Message de l'Archevêque" },
    ]}
  >
    <article className="rounded-2xl bg-card border border-gold-light/30 shadow-lg overflow-hidden">
      <div className="h-1 gold-gradient" />
      <div className="p-6 md:p-10 lg:p-12">
        <div className="flex flex-col sm:flex-row items-center gap-6 mb-8 pb-8 border-b border-border">
          <img
            src={portrait}
            alt="Mgr Isaac Jogues Kodjo Agbéménya Gaglo"
            style={{ objectPosition: "center top" }}
            className="w-28 h-36 object-cover rounded-xl shadow-md flex-shrink-0"
          />
          <div className="text-center sm:text-left">
            <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-gold-dark mb-1">
              Archevêque métropolitain de Lomé
            </p>
            <h2 className="font-serif text-xl md:text-2xl font-bold text-foreground">
              Son Excellence Mgr Isaac Jogues Kodjo Agbéménya Gaglo
            </h2>
          </div>
        </div>

        <Quote className="w-8 h-8 text-gold mb-4" />

        <div className="space-y-5 text-foreground/85 leading-relaxed text-base md:text-lg font-light">
          <p>
            Bien-aimés frères et sœurs, prêtres, personnes consacrées et fidèles laïcs de
            l'Archidiocèse de Lomé,
          </p>
          <p>
            C'est dans un cœur débordant d'action de grâce que je m'adresse à vous au lendemain
            de la prise de possession canonique de ce siège métropolitain, célébrée le 30 mai 2026
            en la Cathédrale du Sacré-Cœur de Lomé. Je rends grâce à Dieu pour le don de cette
            Église particulière, pour la ferveur de votre foi et pour l'élan de communion qui nous
            a rassemblés en ce jour historique.
          </p>
          <p>
            Ma gratitude va au Saint-Père pour la confiance qu'il m'a témoignée, à mes prédécesseurs
            dont l'œuvre demeure vivante parmi nous, ainsi qu'à toutes les autorités ecclésiales et
            civiles, aux communautés religieuses, aux mouvements et associations, et à chacun et
            chacune de vous qui avez porté cette journée dans la prière.
          </p>
          <p>
            Désormais, mettons-nous ensemble à l'écoute de l'Esprit Saint pour avancer sur les chemins
            de la mission, de la sainteté et du service. Sous le regard maternel de la Vierge Marie et
            à l'école du Sacré-Cœur de Jésus, faisons de notre Archidiocèse un signe vivant
            d'espérance, de communion et de charité au cœur du Togo.
          </p>
          <p>
            Que le Seigneur, riche en miséricorde, bénisse nos familles, nos paroisses, nos jeunes,
            nos malades et tous ceux qui souffrent. Demeurons unis dans la prière et dans l'amour
            fraternel, afin que notre Église-Famille de Dieu rayonne l'Évangile en toute vérité.
          </p>
        </div>

        <div className="mt-8 pt-6 border-t border-border">
          <p className="font-serif italic text-lg text-foreground">
            + Isaac Jogues Kodjo Agbéménya Gaglo
          </p>
          <p className="text-xs text-muted-foreground tracking-wide uppercase mt-1">
            Archevêque métropolitain de Lomé
          </p>
        </div>

        <div className="mt-8 pt-6 border-t border-border">
          <ShareButtons title="Message de l'Archevêque de Lomé" />
        </div>
      </div>
    </article>

    <div className="text-center mt-10">
      <Link
        to="/archeveque/coin"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-navy-dark text-primary-foreground font-semibold text-sm hover:bg-navy transition-colors"
      >
        Découvrir le Coin de l'Archevêque <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  </SectionPage>
);

export default ArchbishopMessagePage;
