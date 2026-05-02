// Données structurées de l'organisation et des services de l'Archidiocèse de Lomé
// Basé sur le décret de nominations 2025 (N° 340/25). À compléter / mettre à jour à mesure
// que des informations officielles supplémentaires sont publiées.

export type Member = {
  name: string;
  role: string;
  contact?: string;
};

export type Section = {
  title: string;
  description?: string;
  members?: Member[];
  notes?: string[];
};

// ============== ORGANISATION ==============

export const curieDiocesaine: Section[] = [
  {
    title: "Vicariat général",
    description:
      "Le Vicaire général assiste l'Archevêque dans le gouvernement pastoral et administratif de l'Archidiocèse.",
    members: [{ name: "À préciser", role: "Vicaire général" }],
  },
  {
    title: "Vicariat épiscopal",
    description:
      "Les Vicaires épiscopaux sont chargés de domaines pastoraux spécifiques par délégation de l'Archevêque.",
    members: [
      { name: "À préciser", role: "Vicaire épiscopal pour la pastorale" },
      { name: "À préciser", role: "Vicaire épiscopal pour le clergé" },
    ],
  },
  {
    title: "Chancellerie",
    description:
      "La Chancellerie tient les registres officiels de l'Archidiocèse et authentifie les actes diocésains.",
    members: [{ name: "À préciser", role: "Chancelier" }],
  },
  {
    title: "Délégués épiscopaux",
    description:
      "Les Délégués épiscopaux représentent l'Archevêque pour des missions spécifiques.",
    members: [
      { name: "À préciser", role: "Délégué épiscopal aux consacrés" },
      { name: "À préciser", role: "Délégué épiscopal aux laïcs" },
    ],
  },
];

export const conseilPresbyteral = {
  description:
    "Le Conseil presbytéral représente le presbyterium et aide l'Archevêque dans le gouvernement pastoral du diocèse, conformément au can. 495 du Code de droit canonique.",
  president: { name: "S. Exc. Mgr Isaac Jogues Kodjo Agbéménya Gaglo", role: "Président — Archevêque de Lomé" },
  members: [
    { name: "À préciser", role: "Vicaire général", zone: "Curie" },
    { name: "À préciser", role: "Représentant du doyenné de Lomé-Centre", zone: "Lomé-Centre" },
    { name: "À préciser", role: "Représentant du doyenné de Lomé-Est", zone: "Lomé-Est" },
    { name: "À préciser", role: "Représentant du doyenné de Lomé-Ouest", zone: "Lomé-Ouest" },
    { name: "À préciser", role: "Représentant du doyenné de Lomé-Nord", zone: "Lomé-Nord" },
    { name: "À préciser", role: "Représentant des religieux", zone: "Vie consacrée" },
  ],
};

export const officeLiturgie = {
  description:
    "L'Office de la Liturgie veille à la dignité, à la beauté et à la fidélité des célébrations liturgiques dans tout l'Archidiocèse, et accompagne la formation des acteurs liturgiques.",
  members: [
    { name: "À préciser", role: "Directeur de l'Office de la Liturgie" },
    { name: "À préciser", role: "Maître des cérémonies de l'Archevêque" },
    { name: "À préciser", role: "Responsable du chant liturgique" },
  ],
  sacristie: {
    title: "Sacristie de la Cathédrale Sacré-Cœur",
    description:
      "La sacristie centrale de l'Archidiocèse, attenante à la Cathédrale Sacré-Cœur de Lomé.",
    contact: "Cathédrale Sacré-Cœur — Lomé",
  },
};

export const cdae = {
  title: "Conseil Diocésain pour les Affaires Économiques (CDAE)",
  description:
    "Le CDAE assiste l'Archevêque dans la gestion des biens temporels de l'Archidiocèse, conformément aux can. 492-494 du Code de droit canonique.",
  president: { name: "S. Exc. Mgr Isaac Jogues Kodjo Agbéménya Gaglo", role: "Président" },
  members: [
    { name: "À préciser", role: "Économe diocésain" },
    { name: "À préciser", role: "Membre du CDAE" },
    { name: "À préciser", role: "Membre du CDAE" },
  ],
  economat: {
    title: "Économat diocésain",
    description:
      "L'Économat assure la gestion comptable et financière de l'Archidiocèse, l'administration du patrimoine et le soutien aux paroisses.",
    members: [
      { name: "À préciser", role: "Économe diocésain" },
      { name: "À préciser", role: "Économe adjoint" },
      { name: "À préciser", role: "Comptable diocésain" },
    ],
    contact: "Archevêché de Lomé — B.P. 1505, Lomé, Togo",
  },
};

// ============== SERVICES DIOCÉSAINS ==============

export const servicesData = {
  administratifs: {
    title: "Services administratifs",
    description:
      "Le secrétariat de l'Archevêché assure l'accueil du public, la gestion du courrier officiel et la coordination administrative au service de l'Archevêque et de la Curie.",
    contact: {
      adresse: "Archevêché de Lomé — B.P. 1505, Lomé, Togo",
      telephone: "+228 XX XX XX XX",
      email: "secretariat@archidiocese-lome.org",
      horaires: "Lundi – Vendredi : 08h00 – 12h00 / 15h00 – 17h00",
    },
    members: [
      { name: "À préciser", role: "Secrétaire de l'Archevêque" },
      { name: "À préciser", role: "Responsable du courrier" },
    ],
  },
  communications: {
    title: "Service des communications",
    description:
      "Le service diocésain des communications coordonne la présence médiatique de l'Église à Lomé : presse écrite, radio, audiovisuel, communication numérique et formation.",
    organes: [
      {
        title: "EDIVERBUM",
        desc: "Maison d'édition diocésaine — publications spirituelles, pastorales et liturgiques.",
      },
      {
        title: "BI.DI.S.A",
        desc: "Bibliothèque diocésaine — fonds documentaire au service de la formation et de la recherche.",
      },
      {
        title: "CEDICOM",
        desc: "Centre Diocésain de Communication — formation, production audiovisuelle et accompagnement des paroisses dans le digital.",
      },
      {
        title: "Conseil des communications sociales",
        desc: "Organe consultatif réunissant les acteurs diocésains de la communication.",
      },
    ],
    members: [
      { name: "À préciser", role: "Directeur diocésain des communications" },
      { name: "À préciser", role: "Responsable EDIVERBUM" },
      { name: "À préciser", role: "Responsable CEDICOM" },
    ],
  },
  droit: {
    title: "Service du droit",
    description:
      "Le service du droit regroupe la Chancellerie et les organes juridictionnels de l'Archidiocèse, au service de la justice ecclésiale et de la rigueur canonique.",
    organes: [
      {
        title: "Chancellerie",
        desc: "Tient les registres officiels et authentifie les actes diocésains.",
      },
      {
        title: "Tribunal ecclésiastique",
        desc: "Statue sur les causes matrimoniales et autres causes prévues par le droit canonique.",
      },
      {
        title: "Tribunal interdiocésain d'appel",
        desc: "Instance d'appel pour les sentences rendues en première instance.",
      },
    ],
    members: [
      { name: "À préciser", role: "Chancelier" },
      { name: "À préciser", role: "Officiel (Vicaire judiciaire)" },
      { name: "À préciser", role: "Juge ecclésiastique" },
      { name: "À préciser", role: "Défenseur du lien" },
    ],
  },
  catechese: {
    title: "Service diocésain de la catéchèse",
    description:
      "Le service de la catéchèse accompagne l'éveil et l'approfondissement de la foi des fidèles à tous les âges de la vie, et coordonne la formation des catéchistes.",
    members: [
      { name: "À préciser", role: "Directeur diocésain de la catéchèse" },
      { name: "À préciser", role: "Responsable de la formation des catéchistes" },
    ],
    centre: {
      title: "Centre catéchétique « Parole et Vie »",
      description:
        "Centre diocésain de formation, de production et de diffusion de matériel catéchétique au service des paroisses.",
      contact: "Lomé — Archidiocèse de Lomé",
    },
  },
  pastorales: {
    title: "Pastorales spécialisées",
    description:
      "Les pastorales spécialisées rejoignent les fidèles dans la diversité de leurs états de vie et de leurs missions.",
    sections: [
      {
        title: "Pastorale de la famille",
        desc: "Accompagnement des fiancés, des époux et des familles ; préparation au mariage et soutien aux situations particulières.",
        members: [{ name: "À préciser", role: "Directeur de la pastorale de la famille" }],
      },
      {
        title: "Pastorale des jeunes",
        desc: "Animation, formation et accompagnement spirituel des jeunes de l'Archidiocèse.",
        members: [{ name: "À préciser", role: "Aumônier diocésain des jeunes" }],
      },
      {
        title: "Pastorale des vocations",
        desc: "Éveil, accompagnement et discernement des vocations sacerdotales, religieuses et laïques engagées.",
        members: [{ name: "À préciser", role: "Directeur diocésain des vocations" }],
      },
    ],
  },
  sante: {
    title: "Pastorale de la santé",
    description:
      "La pastorale de la santé accompagne les malades, les soignants et les structures sanitaires catholiques de l'Archidiocèse.",
    members: [
      { name: "À préciser", role: "Aumônier diocésain de la santé" },
      { name: "À préciser", role: "Coordonnatrice des aumôneries hospitalières" },
    ],
  },
  caritas: {
    title: "Caritas / Développement",
    description:
      "Caritas Lomé met en œuvre la charité organisée de l'Église : action sociale, urgences, développement intégral et solidarité avec les plus pauvres.",
    members: [
      { name: "À préciser", role: "Directeur diocésain de Caritas" },
      { name: "À préciser", role: "Coordonnateur des projets" },
    ],
    contact: {
      adresse: "Caritas Lomé — Archevêché de Lomé, B.P. 1505",
      telephone: "+228 XX XX XX XX",
      email: "caritas@archidiocese-lome.org",
    },
  },
};

// ============== ŒUVRES, AUMÔNERIES, INSTITUTIONS ==============

export const oeuvresData = [
  {
    category: "Directions diocésaines",
    items: [
      "Direction diocésaine de l'enseignement catholique",
      "Direction diocésaine des œuvres pontificales missionnaires",
      "Direction diocésaine du dialogue interreligieux",
    ],
  },
  {
    category: "Œuvres",
    items: [
      "Œuvre de Saint-Pierre Apôtre",
      "Œuvre de la Sainte-Enfance",
      "Œuvre pour la Propagation de la Foi",
    ],
  },
  {
    category: "Séminaires",
    items: [
      "Grand Séminaire Saint-Gall de Ouidah (formation philosophico-théologique)",
      "Propédeutique Saint-Jean-Paul II",
      "Petit Séminaire Saint-Pie X",
    ],
  },
  {
    category: "Centres spirituels",
    items: [
      "Maison diocésaine d'accueil et de retraite",
      "Centre spirituel Notre-Dame",
      "Monastères et communautés contemplatives partenaires",
    ],
  },
  {
    category: "Aumôneries",
    items: [
      "Aumônerie nationale des étudiants catholiques",
      "Aumônerie des établissements scolaires",
      "Aumônerie des hôpitaux et centres de santé",
      "Aumônerie de la prison civile de Lomé",
      "Aumônerie des forces de l'ordre",
    ],
  },
  {
    category: "Institutions",
    items: [
      "Université catholique de l'Afrique de l'Ouest — Unité Universitaire à Lomé",
      "Institut Saint-Augustin",
      "Centre de formation pastorale et catéchétique",
      "Hôpitaux et dispensaires catholiques de l'Archidiocèse",
    ],
  },
];
