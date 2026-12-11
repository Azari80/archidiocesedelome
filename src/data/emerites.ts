import bishopStrebler from "@/assets/bishop-strebler.webp";
import bishopCessou from "@/assets/bishop-cessou.webp";
import bishopDosseh from "@/assets/bishop-dosseh.webp";
import bishopKpodzro from "@/assets/bishop-kpodzro.webp";
import bishopDzakpah from "@/assets/bishop-dzakpah.webp";
import bishopBarrigah from "@/assets/bishop-barrigah.webp";
import bishopGbikpi from "@/assets/bishop-gbikpi-benissan.webp";

export type EmeriteRecord = {
  slug: string;
  name: string;
  years: string;
  role: string;
  shortDesc: string;
  bio: string[];
  img: string;
  basePath: "archeveques-emerites" | "administrateur-apostolique";
  rank: string;
};

export const emerites: EmeriteRecord[] = [
  {
    slug: "joseph-strebler",
    name: "Mgr Joseph Strebler",
    years: "1945 – 1961",
    role: "1ᵉʳ Archevêque de Lomé",
    rank: "Vicaire apostolique puis Archevêque",
    shortDesc:
      "Vicaire apostolique de Lomé (1945), il devient le 1ᵉʳ Archevêque de Lomé lors de l'érection de l'archidiocèse en 1955.",
    bio: [
      "Joseph-Paul Strebler, de la Société des Missions Africaines (SMA), est nommé vicaire apostolique de Lomé le 8 novembre 1945. Le 29 juin 1946, il est ordonné évêque titulaire de Curubis à Marienthal, en Alsace.",
      "Le 14 septembre 1955, le vicariat apostolique de Lomé est érigé en archidiocèse de Lomé : Mgr Strebler en devient le 1ᵉʳ Archevêque. Il est solennellement intronisé à Lomé le 24 février 1956 par le Cardinal Eugène Tisserant.",
      "Le 24 juillet 1961, le Saint-Siège accepte sa démission et le nomme Administrateur apostolique de l'archidiocèse de Lomé jusqu'à la nomination de son successeur, Mgr Robert Dosseh-Anyron, le 4 avril 1962. Mgr Joseph Strebler quitte le Togo le 23 juin 1962.",
    ],
    img: bishopStrebler,
    basePath: "archeveques-emerites",
  },
  {
    slug: "jean-marie-cessou",
    name: "Mgr Jean-Marie Cessou",
    years: "1923 – 1945",
    role: "Vicaire apostolique du Togo puis de Lomé",
    rank: "Vicaire apostolique",
    shortDesc:
      "Vicaire apostolique du Togo puis de Lomé, figure fondatrice de l'Église à Lomé avant l'érection de l'archidiocèse.",
    bio: [
      "Le Père Jean-Marie Cessou, de la Société des Missions Africaines (SMA), est nommé Administrateur apostolique du Togo le 11 janvier 1921. Il arrive sur place le 25 septembre 1921.",
      "Nommé vicaire apostolique du Togo le 20 mars 1923, il est ordonné évêque à la cathédrale de Lomé le 15 juillet 1923. Lorsque le vicariat prend le nom de Lomé en 1938, il devient vicaire apostolique de Lomé.",
      "Il a guidé l'Église à Lomé pendant plus de deux décennies, jusqu'à son décès survenu à Lomé le 3 mars 1945.",
    ],
    img: bishopCessou,
    basePath: "archeveques-emerites",
  },
  {
    slug: "robert-casimir-dosseh-anyron",
    name: "Mgr Robert Casimir Dosseh-Anyron",
    years: "1962 – 1992",
    role: "2ᵉ Archevêque de Lomé",
    rank: "Archevêque émérite",
    shortDesc:
      "Premier évêque autochtone à la tête de l'Archidiocèse de Lomé.",
    bio: [
      "Mgr Robert-Casimir Tonyui Messan Dosseh-Anyron est nommé Archevêque de Lomé le 10 mars 1962. Premier évêque autochtone à occuper ce siège, il est sacré et intronisé Archevêque de Lomé lors de grandes cérémonies tenues du 8 au 11 juin 1962, par le Cardinal Julius Doepfner.",
      "Il a dirigé l'Archidiocèse pendant trente années, jusqu'en 1992, où il est nommé Évêque émérite de Lomé. Le 10 juin 2012, il a célébré le jubilé des 50 ans de son épiscopat.",
      "Il est décédé le 15 avril 2014.",
    ],
    img: bishopDosseh,
    basePath: "archeveques-emerites",
  },
  {
    slug: "philippe-fanoko-kpodzro",
    name: "Mgr Philippe Fanoko Kpodzro",
    years: "1992 – 2007",
    role: "3ᵉ Archevêque de Lomé",
    rank: "Archevêque émérite",
    shortDesc:
      "Figure majeure de l'Église togolaise, ancien évêque d'Atakpamé avant de prendre la tête de l'Archidiocèse de Lomé.",
    bio: [
      "Mgr Philippe Fanoko Kossi Kpodzro a d'abord été à la tête du diocèse d'Atakpamé de 1976 à 1992.",
      "Il est nommé Archevêque de Lomé le 17 décembre 1992 et exerce cette charge jusqu'au 8 juin 2007.",
      "Pasteur engagé, il a marqué la vie ecclésiale et publique du Togo durant son ministère épiscopal.",
    ],
    img: bishopKpodzro,
    basePath: "archeveques-emerites",
  },
  {
    slug: "denis-komivi-amuzu-dzakpah",
    name: "Mgr Denis Komivi Amuzu-Dzakpah",
    years: "2007 – 2019",
    role: "4ᵉ Archevêque de Lomé",
    rank: "Archevêque émérite",
    shortDesc:
      "Pasteur engagé dans la modernisation pastorale et le dialogue, à la tête de l'Archidiocèse de 2007 à 2019.",
    bio: [
      "Mgr Denis Komivi Amuzu-Dzakpah est nommé Archevêque de Lomé le 8 juin 2007.",
      "Il est ordonné évêque le 15 août 2007 au bas-fond du Collège Saint-Joseph, et prend possession canoniquement du siège épiscopal le 16 août 2007 à la cathédrale de Lomé.",
      "Il a guidé l'Archidiocèse de Lomé jusqu'au 23 novembre 2019.",
    ],
    img: bishopDzakpah,
    basePath: "archeveques-emerites",
  },
  {
    slug: "nicodeme-barrigah-benissan",
    name: "Mgr Nicodème Barrigah-Bénissan",
    years: "2019 – 2024",
    role: "5ᵉ Archevêque de Lomé",
    rank: "Archevêque",
    shortDesc:
      "Archevêque de Lomé du 23 novembre 2019 jusqu'à son rappel à Dieu, le 4 août 2024.",
    bio: [
      "Mgr Nicodème Anani Barrigah-Benissan a été pendant onze années à la tête de l'Église Famille de Dieu à Atakpamé, de 2008 à 2019.",
      "Il est nommé Archevêque de Lomé le 23 novembre 2019.",
      "Il a guidé l'Archidiocèse jusqu'à son rappel à Dieu, survenu le 4 août 2024.",
    ],
    img: bishopBarrigah,
    basePath: "archeveques-emerites",
  },
  {
    slug: "jean-gbikpi-benissan",
    name: "Mgr Jean Gbikpi-Benissan",
    years: "1992",
    role: "Administrateur apostolique",
    rank: "Administrateur apostolique",
    shortDesc:
      "Administrateur apostolique de l'Archidiocèse de Lomé de 1992 jusqu'à la nomination de Mgr Philippe Fanoko Kpodzro.",
    bio: [
      "À la suite de Mgr Robert-Casimir Dosseh-Anyron, Mgr Jean Gbikpi-Benissan a dirigé l'Archidiocèse de Lomé en qualité d'Administrateur apostolique, de 1992 jusqu'à la nomination de Mgr Philippe Fanoko Kpodzro en décembre 1992.",
      "Il convient de rappeler qu'il n'a pas été Archevêque de Lomé, mais Administrateur apostolique, assurant la continuité pastorale et la gouvernance de l'Archidiocèse durant cette période de transition.",
    ],
    img: bishopGbikpi,
    basePath: "administrateur-apostolique",
  },
];

export const getEmeriteBySlug = (slug?: string) =>
  emerites.find((e) => e.slug === slug);
