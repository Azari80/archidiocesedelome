// Données paroisses structurées par doyenné. Champs prêts pour migration vers une base de données.
// Les valeurs « À préciser » seront enrichies par les responsables diocésains.

export type MasseSchedule = { jour: string; heures: string[] };

export type Paroisse = {
  id: string;
  nom: string;
  patron?: string;
  cure: string;
  vicaires?: string[];
  adresse?: string;
  telephone?: string;
  email?: string;
  site?: string;
  facebook?: string;
  whatsapp?: string;
  mapsQuery?: string; // utilisé pour l'embed Google Maps
  messes?: MasseSchedule[];
};

export type Doyenne = {
  id: string;
  nom: string;
  doyen?: string;
  description?: string;
  paroisses: Paroisse[];
};

export const doyennes: Doyenne[] = [
  {
    id: "lome-centre",
    nom: "Doyenné de Lomé-Centre",
    doyen: "À préciser",
    description: "Le doyenné historique abritant la Cathédrale Sacré-Cœur, cœur spirituel de l'Archidiocèse.",
    paroisses: [
      {
        id: "cathedrale-sacre-coeur",
        nom: "Cathédrale Sacré-Cœur de Jésus",
        patron: "Sacré-Cœur de Jésus",
        cure: "À préciser",
        vicaires: ["À préciser"],
        adresse: "Rue de la Marina, Lomé",
        telephone: "+228 XX XX XX XX",
        email: "cathedrale@archidiocese-lome.org",
        mapsQuery: "Cathédrale Sacré-Cœur Lomé Togo",
        messes: [
          { jour: "Dimanche", heures: ["06h00", "08h00", "10h00", "18h00"] },
          { jour: "Lundi – Samedi", heures: ["06h30", "18h30"] },
        ],
      },
      {
        id: "saint-augustin",
        nom: "Paroisse Saint-Augustin",
        patron: "Saint Augustin",
        cure: "À préciser",
        adresse: "Lomé-Centre",
        mapsQuery: "Paroisse Saint-Augustin Lomé",
        messes: [
          { jour: "Dimanche", heures: ["07h00", "09h30", "18h00"] },
          { jour: "Semaine", heures: ["06h30"] },
        ],
      },
    ],
  },
  {
    id: "lome-est",
    nom: "Doyenné de Lomé-Est",
    doyen: "À préciser",
    paroisses: [
      {
        id: "saint-pierre-paul",
        nom: "Paroisse Saints-Pierre-et-Paul",
        cure: "À préciser",
        adresse: "Lomé-Est",
        mapsQuery: "Saints Pierre et Paul Lomé",
        messes: [{ jour: "Dimanche", heures: ["07h00", "09h30"] }],
      },
      {
        id: "notre-dame-fatima",
        nom: "Paroisse Notre-Dame de Fatima",
        cure: "À préciser",
        adresse: "Lomé-Est",
        mapsQuery: "Notre Dame de Fatima Lomé",
        messes: [{ jour: "Dimanche", heures: ["07h30", "10h00"] }],
      },
    ],
  },
  {
    id: "lome-ouest",
    nom: "Doyenné de Lomé-Ouest",
    doyen: "À préciser",
    paroisses: [
      {
        id: "sainte-therese",
        nom: "Paroisse Sainte-Thérèse-de-l'Enfant-Jésus",
        cure: "À préciser",
        adresse: "Lomé-Ouest",
        mapsQuery: "Sainte Thérèse Lomé",
        messes: [{ jour: "Dimanche", heures: ["07h00", "10h00"] }],
      },
      {
        id: "saint-joseph",
        nom: "Paroisse Saint-Joseph",
        cure: "À préciser",
        adresse: "Lomé-Ouest",
        mapsQuery: "Paroisse Saint Joseph Lomé",
        messes: [{ jour: "Dimanche", heures: ["07h30", "09h30"] }],
      },
    ],
  },
  {
    id: "lome-nord",
    nom: "Doyenné de Lomé-Nord",
    doyen: "À préciser",
    paroisses: [
      {
        id: "christ-roi",
        nom: "Paroisse Christ-Roi",
        cure: "À préciser",
        adresse: "Lomé-Nord",
        mapsQuery: "Christ Roi Lomé",
        messes: [{ jour: "Dimanche", heures: ["07h00", "09h30"] }],
      },
      {
        id: "saint-michel",
        nom: "Paroisse Saint-Michel-Archange",
        cure: "À préciser",
        adresse: "Lomé-Nord",
        mapsQuery: "Saint Michel Lomé",
        messes: [{ jour: "Dimanche", heures: ["07h30", "10h00"] }],
      },
    ],
  },
];
