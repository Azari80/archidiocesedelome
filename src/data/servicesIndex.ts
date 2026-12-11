// Index of all "Services diocésains" with image, route and category.
// Used by the hub page and the navigation menu.

import administratifImg from "@/assets/services/administratif.webp";
import communicationsImg from "@/assets/services/communications.webp";
import droitImg from "@/assets/services/droit.webp";
import catecheseImg from "@/assets/services/catechese.webp";
import familleImg from "@/assets/services/famille.webp";
import jeunesPretresImg from "@/assets/services/jeunes-pretres.webp";
import jeunesImg from "@/assets/services/jeunes.webp";
import santeImg from "@/assets/services/sante.webp";
import ocdiImg from "@/assets/services/ocdi.webp";
import ecoleImg from "@/assets/services/ecole.webp";
import vocationsImg from "@/assets/services/vocations.webp";
import missionsImg from "@/assets/services/missions.webp";
import liturgieImg from "@/assets/services/liturgie.webp";
import secretariatsImg from "@/assets/services/secretariats.webp";
import oeuvresImg from "@/assets/services/oeuvres.webp";

export type ServiceCategory =
  | "Administration"
  | "Communication & Droit"
  | "Pastorale"
  | "Formation & Vocations"
  | "Œuvres & Solidarité";

export type ServiceCard = {
  id: string;
  title: string;
  short: string;
  href: string;
  image: string;
  category: ServiceCategory;
};

export const servicesIndex: ServiceCard[] = [
  {
    id: "administratifs",
    title: "Services administratifs",
    short: "Secrétariat de l'Archevêché, accueil et gestion administrative.",
    href: "/services/administratifs",
    image: administratifImg,
    category: "Administration",
  },
  {
    id: "secretariats",
    title: "Secrétariats généraux & institutions",
    short: "Secrétariats des conseils diocésains et institutions associées.",
    href: "/services/secretariats",
    image: secretariatsImg,
    category: "Administration",
  },
  {
    id: "communications",
    title: "Service des communications",
    short: "TV Spes, BU.NA.B., Centre Christ Rédempteur et conseil communications.",
    href: "/services/communications",
    image: communicationsImg,
    category: "Communication & Droit",
  },
  {
    id: "droit",
    title: "Service du droit",
    short: "Chancellerie et Tribunaux Ecclésiastiques diocésain et interdiocésain.",
    href: "/services/droit",
    image: droitImg,
    category: "Communication & Droit",
  },
  {
    id: "catechese",
    title: "Service de la catéchèse",
    short: "Centre catéchétique « Parole et Vie » et formation des catéchistes.",
    href: "/services/catechese",
    image: catecheseImg,
    category: "Pastorale",
  },
  {
    id: "famille",
    title: "Pastorale de la famille",
    short: "Préparation au mariage et accompagnement des familles.",
    href: "/services/pastorale-famille",
    image: familleImg,
    category: "Pastorale",
  },
  {
    id: "jeunes-pretres",
    title: "Pastorale des jeunes prêtres",
    short: "Accompagnement fraternel et formation continue des jeunes prêtres.",
    href: "/services/jeunes-pretres",
    image: jeunesPretresImg,
    category: "Pastorale",
  },
  {
    id: "jeunes",
    title: "Pastorale des jeunes",
    short: "Animation et accompagnement spirituel des jeunes du diocèse.",
    href: "/services/pastorale-jeunes",
    image: jeunesImg,
    category: "Pastorale",
  },
  {
    id: "sante",
    title: "Pastorale de la santé",
    short: "Aumôneries hospitalières et santé des prêtres.",
    href: "/services/sante",
    image: santeImg,
    category: "Pastorale",
  },
  {
    id: "liturgie",
    title: "Liturgie & musique sacrée",
    short: "Cérémonies, liturgie diocésaine et chant sacré.",
    href: "/services/liturgie",
    image: liturgieImg,
    category: "Pastorale",
  },
  {
    id: "ocdi",
    title: "Développement Humain Intégral & OCDI",
    short: "Conseil diocésain pour le développement intégral et l'OCDI-Caritas.",
    href: "/services/ocdi",
    image: ocdiImg,
    category: "Œuvres & Solidarité",
  },
  {
    id: "enseignement",
    title: "Enseignement catholique",
    short: "Direction diocésaine de l'enseignement catholique.",
    href: "/services/enseignement",
    image: ecoleImg,
    category: "Formation & Vocations",
  },
  {
    id: "vocations",
    title: "Pastorale des vocations",
    short: "Éveil et accompagnement des vocations sacerdotales et religieuses.",
    href: "/services/vocations",
    image: vocationsImg,
    category: "Formation & Vocations",
  },
  {
    id: "missions",
    title: "Prêtres en mission à l'étranger",
    short: "Coordination des prêtres togolais en mission dans le monde.",
    href: "/services/missions",
    image: missionsImg,
    category: "Formation & Vocations",
  },
  {
    id: "oeuvres",
    title: "Œuvres diocésaines",
    short: "Séminaires, université, écoles, sanctuaires et grandes œuvres.",
    href: "/services/oeuvres",
    image: oeuvresImg,
    category: "Œuvres & Solidarité",
  },
];

export const serviceCategories: ServiceCategory[] = [
  "Administration",
  "Communication & Droit",
  "Pastorale",
  "Formation & Vocations",
  "Œuvres & Solidarité",
];
