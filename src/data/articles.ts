import slideNomination from "@/assets/mgr-gaglo-portrait.webp";
import slideChrismale from "@/assets/slide-messe-chrismale.webp";
import slideCathedral from "@/assets/hero-cathedral.webp";
import slideOfficiel from "@/assets/gaglo-officiel-portrait.webp";
import galleryMass from "@/assets/gallery-mass.webp";
import galleryChoir from "@/assets/gallery-choir.webp";
import galleryInterior from "@/assets/gallery-interior.webp";
import galleryCathedral from "@/assets/gallery-cathedral.webp";

export type Article = {
  slug: string;
  image: string;
  badge: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  meta?: string;
  countdownTo?: string;
  cta: string;
  gallery?: string[];
  body: string[];
  /** Contenu brut (Markdown léger) pour le rendu enrichi. */
  content?: string;
  /** When true, the slider does not render text overlay (badge/title/meta) — used when the image already contains the text. */
  hideSlideOverlay?: boolean;
  /** CSS object-position for the hero slide image (e.g. "top", "center", "50% 20%"). */
  slideObjectPosition?: string;
  /** object-fit override for the slide ("cover" by default). Use "contain" to show the entire poster image. */
  slideObjectFit?: "cover" | "contain";
  /** When true, the slide is rendered as an archived historical event (no countdown, archive CTAs). */
  archive?: boolean;
  /** ISO date of publication (used for sorting in the Centre Média). */
  publishedAt?: string;
  /** Mise en avant « À la Une » sur l'accueil. */
  isFeatured?: boolean;
  /** Contenu épinglé (priorité d'affichage). */
  isPinned?: boolean;
  /** Ordre de mise en avant à la Une. */
  featuredOrder?: number;
  /** Affiché dans le slider principal de l'accueil. */
  showInSlider?: boolean;
  /** Ordre d'affichage dans le slider. */
  sliderOrder?: number;
  /** Type d'actualité : major | communique | historique. */
  articleType?: string;
  /** Citation mise en valeur dans l'article. */
  pullQuote?: string;
  /** Légende de l'image de couverture. */
  caption?: string;
  /** Document PDF associé. */
  pdfUrl?: string;
  /** Vidéo associée (URL YouTube ou autre). */
  videoUrl?: string;
};

export const articles: Article[] = [
  {
    slug: "prise-de-possession-canonique-2026",
    image: slideCathedral,
    badge: "Événement majeur",
    category: "Événement",
    title: "Prise de possession canonique de Mgr Isaac Jogues Gaglo",
    excerpt:
      "Le 30 mai 2026, l'Église-Famille de Dieu à Lomé accueillera son nouveau Pasteur en la Cathédrale Sacré-Cœur.",
    date: "30 mai 2026",
    meta: "30 mai 2026 — 9h · Cathédrale Sacré-Cœur de Lomé",
    cta: "Voir les détails",
    archive: true,
    slideObjectFit: "cover",
    slideObjectPosition: "center",
    gallery: [galleryCathedral, galleryMass, galleryInterior],
    body: [
      "Dans une profonde action de grâce et une grande espérance, l'Église-Famille de Dieu à Lomé se prépare à accueillir son nouveau Pasteur.",
      "La célébration solennelle marquera l'entrée officielle de Mgr Isaac Jogues Kodjo Agbéménya Gaglo dans sa mission au service du Peuple de Dieu.",
      "Tous les fidèles, prêtres, religieux et religieuses sont invités à se joindre à cette grande action de grâce le 30 mai 2026 à 9h en la Cathédrale Sacré-Cœur de Lomé.",
    ],
  },
  {
    slug: "nomination-archeveque-lome",
    image: slideNomination,
    badge: "Annonce officielle",
    category: "Communiqué",
    title: "Nomination de l'Archevêque de Lomé",
    excerpt:
      "Le Saint-Siège a annoncé la nomination de Mgr Isaac Jogues Gaglo comme nouvel Archevêque de Lomé.",
    date: "10 avril 2026",
    cta: "Lire l'annonce",
    slideObjectPosition: "center 25%",
    gallery: [slideNomination, galleryCathedral, galleryInterior, galleryMass],
    body: [
      "Le Saint-Siège, par l'intermédiaire du Nonce Apostolique au Togo, a annoncé la nomination de Mgr Isaac Jogues Kodjo Agbéménya Gaglo comme Archevêque de Lomé.",
      "Appelé à guider le Peuple de Dieu dans la foi, l'espérance et la charité, le nouvel Archevêque succède à une longue lignée de pasteurs au service de l'Église à Lomé.",
      "Cette nomination historique est accueillie avec joie et action de grâce par tout le clergé et les fidèles de l'Archidiocèse.",
    ],
  },
  {
    slug: "messe-chrismale-2026",
    image: slideChrismale,
    badge: "Liturgie",
    category: "Spiritualité",
    title: "Messe chrismale — 31 mars 2026",
    excerpt:
      "Plus de quatre cents prêtres rassemblés autour de leur pasteur pour la consécration des huiles saintes.",
    date: "31 mars 2026",
    cta: "Voir les photos",
    gallery: [slideChrismale, galleryChoir, galleryMass, galleryInterior],
    body: [
      "Dans une profonde communion sacerdotale, plus de quatre cents prêtres se sont rassemblés autour de leur pasteur.",
      "Présidée par Mgr Isaac Jogues Gaglo, en présence de Mgr Denis Komivi Amouzou-Dzakpah, archevêque émérite, cette célébration a manifesté l'unité et la vitalité spirituelle de l'Église à Lomé.",
      "La consécration du saint chrême et la bénédiction des huiles ont marqué l'engagement renouvelé du presbyterium au service du Peuple de Dieu.",
    ],
  },
  {
    slug: "bienvenue-archidiocese-lome",
    image: slideCathedral,
    badge: "Archidiocèse",
    category: "Vie de l'Église",
    title: "Bienvenue dans l'Archidiocèse de Lomé",
    excerpt:
      "Au cœur de la vie spirituelle togolaise, l'Archidiocèse de Lomé est un lieu de foi vivante et de mission.",
    date: "Avril 2026",
    cta: "Découvrir",
    gallery: [slideCathedral, galleryCathedral, galleryInterior],
    body: [
      "Au cœur de la vie spirituelle du peuple togolais, l'Archidiocèse de Lomé est un lieu de foi vivante, de communion et de mission.",
      "La Cathédrale Sacré-Cœur de Jésus en est le signe visible et le centre spirituel.",
      "Découvrez la richesse de notre diocèse, ses paroisses, ses œuvres et la vie quotidienne d'une Église en mission.",
    ],
  },
  {
    slug: "portrait-officiel-archeveque",
    image: slideOfficiel,
    badge: "Portrait officiel",
    category: "Archevêque",
    title: "Son Excellence Mgr Isaac Jogues Kodjo Agbéménya Gaglo",
    excerpt: "Archevêque de Lomé — Portrait officiel.",
    date: "Avril 2026",
    meta: "Archevêque de Lomé",
    cta: "Découvrir l'archevêque",
    slideObjectFit: "cover",
    slideObjectPosition: "center top",
    gallery: [slideOfficiel, galleryCathedral],
    body: [
      "Portrait officiel de Son Excellence Mgr Isaac Jogues Kodjo Agbéménya Gaglo, Archevêque métropolitain de Lomé.",
      "« In finem dilexit eos » — Il les aima jusqu'au bout (Jn 13, 1).",
    ],
  },
];

export const getArticleBySlug = (slug: string) =>
  articles.find((a) => a.slug === slug);
