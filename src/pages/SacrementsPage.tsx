import { Link } from "react-router-dom";
import SectionPage from "@/components/SectionPage";
import { Droplets, Flame, Wheat, HeartHandshake, HandHeart, Crown, Heart, Church } from "lucide-react";
import { Button } from "@/components/ui/button";

const sacrements = [
  {
    icon: Droplets,
    name: "Le Baptême",
    desc: "Premier sacrement de l'initiation chrétienne, le baptême plonge le croyant dans la mort et la résurrection du Christ. Il fait du baptisé un enfant de Dieu, membre de l'Église.",
  },
  {
    icon: Flame,
    name: "La Confirmation",
    desc: "Don de l'Esprit Saint qui affermit la foi reçue au baptême. Le confirmé est appelé à témoigner du Christ avec courage dans le monde.",
  },
  {
    icon: Wheat,
    name: "L'Eucharistie",
    desc: "Source et sommet de la vie chrétienne. Le Christ se donne véritablement sous les espèces du pain et du vin pour nourrir notre vie spirituelle.",
  },
  {
    icon: HeartHandshake,
    name: "La Réconciliation",
    desc: "Sacrement du pardon et de la miséricorde. Par la confession, le pénitent reçoit le pardon de Dieu et la paix du cœur.",
  },
  {
    icon: HandHeart,
    name: "L'Onction des malades",
    desc: "Don de la grâce et du réconfort aux fidèles éprouvés par la maladie ou la vieillesse, pour les unir à la passion salvifique du Christ.",
  },
  {
    icon: Crown,
    name: "L'Ordre",
    desc: "Sacrement par lequel l'Église transmet la mission confiée par le Christ à ses Apôtres : enseigner, sanctifier et gouverner le peuple de Dieu.",
  },
  {
    icon: Heart,
    name: "Le Mariage",
    desc: "Alliance sacrée par laquelle un homme et une femme s'unissent dans le Seigneur pour fonder un foyer chrétien, image de l'amour du Christ pour son Église.",
  },
];

const SacrementsPage = () => (
  <SectionPage
    title="Les sept sacrements"
    subtitle="Signes efficaces de la grâce de Dieu"
    intro="L'Église célèbre sept sacrements institués par le Christ pour donner la vie divine, sanctifier les fidèles et bâtir le Corps du Christ. Chacun est un don gratuit de Dieu pour notre salut."
    breadcrumbs={[{ label: "Accueil", href: "/" }, { label: "Sacrements" }]}
  >
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 mb-12">
      {sacrements.map(({ icon: Icon, name, desc }) => (
        <article
          key={name}
          className="group relative rounded-2xl bg-card border border-border p-6 card-hover overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-0.5 gold-gradient opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mb-5 group-hover:bg-gold/20 transition-colors">
            <Icon className="w-7 h-7 text-gold-dark" />
          </div>
          <h3 className="font-serif text-xl font-bold text-foreground mb-3">{name}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed text-justify hyphens-auto">{desc}</p>
        </article>
      ))}
    </div>

    <section className="rounded-2xl bg-navy-dark text-primary-foreground p-8 md:p-10 text-center relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px gold-gradient" />
      <Church className="w-10 h-10 mx-auto mb-4 text-gold-light" />
      <h2 className="font-serif text-2xl md:text-3xl font-bold mb-3">Demander un sacrement</h2>
      <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-6 leading-relaxed">
        Pour préparer un sacrement, inscrire un enfant au catéchisme ou demander conseil,
        rapprochez-vous de votre paroisse. Les équipes pastorales vous accueilleront avec joie.
      </p>
      <Button asChild variant="gold" size="lg">
        <Link to="/paroisses">Trouver ma paroisse</Link>
      </Button>
    </section>
  </SectionPage>
);

export default SacrementsPage;
