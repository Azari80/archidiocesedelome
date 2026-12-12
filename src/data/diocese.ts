import { equipe, formation, hopitaux, institution, zones } from "./responsabilites";

// Données structurées de l'organisation et des services de l'Archidiocèse de Lomé.
// Fonctions actualisées à partir du décret 249a du 1er août 2026.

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
      "Les Vicaires généraux assistent l'Archevêque dans le gouvernement pastoral et administratif de l'Archidiocèse.",
    members: [
      {
        name: "Mgr Laurent KPOGO",
        role: "Vicaire Général — vie pastorale (CCCB, Laïcat, catéchèse), constructions, finances, OPM, éducation, œuvres sociales et structures sanitaires",
      },
      {
        name: "T.R.P. Gratien Stanislas AKOUETE",
        role: "Vicaire Général, Modérateur de la Curie — pastorale des vocations et séminaristes, liturgie, clergé diocésain, prêtres en mission, œcuménisme",
      },
    ],
  },
  {
    title: "Vicariat épiscopal",
    description:
      "Le Vicaire épiscopal est chargé d'un domaine pastoral spécifique par délégation de l'Archevêque.",
    members: [
      { name: "T.R.P. Grégoire AGBALEVON", role: "Vicaire Épiscopal chargé de la Vie Consacrée" },
    ],
  },
  {
    title: "Chancellerie",
    description:
      "La Chancellerie tient les registres officiels de l'Archidiocèse et authentifie les actes diocésains.",
    members: [
      { name: "R.P. Séverin GAKPE", role: "Chancelier — responsable des archives diocésaines" },
      { name: "R.P. Michel KANGNI", role: "Vice-Chancelier — responsable adjoint des archives" },
    ],
  },
  {
    title: "Délégués épiscopaux",
    description:
      "Les Délégués épiscopaux représentent l'Archevêque pour des missions spécifiques.",
    members: [
      { name: "R.P. Désiré KPODAR", role: "Chargé des jeunes prêtres" },
      { name: "R.P. Séverin GAKPE", role: "Chargé des prêtres à l'étranger" },
      { name: "R.P. Boniface SEGBEDJI", role: "Chargé de la santé des prêtres" },
      { name: "R.P. Georges GBAFA", role: "Chargé des séminaristes" },
      { name: "R.P. Pierre AZIADOMEY", role: "Chargé des C.C.C.B" },
    ],
  },
  {
    title: "Conseil épiscopal élargi",
    description:
      "Le Conseil épiscopal élargi réunit les Vicaires généraux, le Vicaire épiscopal, les Délégués épiscopaux et les responsables des services archidiocésains invités.",
  },
];

export const conseilPresbyteral = {
  description:
    "Le Conseil presbytéral représente le presbyterium et aide l'Archevêque dans le gouvernement pastoral du diocèse, conformément au can. 495 du Code de Droit Canonique. Il est notamment composé des Curés Doyens des 13 doyennés de l'Archidiocèse.",
  president: {
    name: "S. Exc. Mgr Isaac-Jogues Kodjo Agbemenya GAGLO",
    role: "Président — Archevêque de Lomé",
  },
  members: [
    { name: "Mgr Laurent KPOGO", role: "Membre", zone: "—" },
    { name: "T.R.P. Gratien Stanislas AKOUETE", role: "Membre", zone: "—" },
    { name: "R.P. Séverin GAKPE", role: "Membre", zone: "—" },
    { name: "R.P. Richard FINI", role: "Membre", zone: "—" },
    { name: "R.P. Donatien ATITSE, mccj", role: "Membre", zone: "—" },
    { name: "R.P. Justin AGBANOUVI", role: "Membre", zone: "—" },
    { name: "R.P. Eugène AHADJI", role: "Membre", zone: "—" },
    { name: "R.P. Jean-Baptiste ALADE", role: "Membre", zone: "—" },
    { name: "R.P. Benoît AMEGAN-HEGBOR", role: "Membre", zone: "—" },
    { name: "R.P. Paul-Marie AMEGASHIE, sma", role: "Membre", zone: "—" },
    { name: "R.P. Johannes AZIABLI", role: "Membre", zone: "—" },
    { name: "R.P. Pierre AZIADOMEY", role: "Membre", zone: "—" },
    { name: "R.P. Michel BADAGBOR", role: "Membre", zone: "—" },
    { name: "R.P. François-Xavier DJAGLI, svd", role: "Membre", zone: "—" },
    { name: "R.P. Bernard GABA-DOVI, sdb", role: "Membre", zone: "—" },
    { name: "R.P. Georges GBAFA", role: "Membre", zone: "—" },
    { name: "R.P. Elias HODOGBE", role: "Membre", zone: "—" },
    { name: "R.P. Casimir KODO", role: "Membre", zone: "—" },
    { name: "R.P. Robert KPOMADA", role: "Membre", zone: "—" },
    { name: "R.P. Arsène Désiré KPODAR", role: "Membre", zone: "—" },
    { name: "R.P. Charles KUZO", role: "Membre", zone: "—" },
    { name: "R.P. Ambroise-Marie MENSAH", role: "Membre", zone: "—" },
    { name: "R.P. Asser Clément MENSAH", role: "Membre", zone: "—" },
    { name: "R.P. Alphonse-Marie MENSAH-DAKU", role: "Membre", zone: "—" },
    { name: "R.P. Germain Antoine SACHY", role: "Membre", zone: "—" },
    { name: "R.P. René TETEGAN-BENISSAN", role: "Membre", zone: "—" },
    { name: "R.P. Philippe TOGAN", role: "Membre", zone: "—" },
    { name: "R.P. Antoine KPOFON", role: "Membre", zone: "—" },
    { name: "R.P. Gilbert SIKA", role: "Membre", zone: "—" },
  ],
};

export const officeLiturgie = {
  description:
    "L'Office de la Liturgie veille à la dignité, à la beauté et à la fidélité des célébrations liturgiques dans tout l'Archidiocèse, et accompagne la formation des acteurs liturgiques.",
  members: [
    { name: "R.P. René TETEGAN-BENISSAN", role: "Secrétaire du Conseil Diocésain pour la Liturgie et les Sacrements — Cérémoniaire" },
    { name: "R.P. Alex-Eugène DOMINGO", role: "Cérémoniaire Adjoint" },
    { name: "R.P. Nestor BADJOGOU", role: "Cérémoniaire Adjoint" },
    { name: "R.P. Jean-Marie BOTOKOUNA", role: "Cérémoniaire Adjoint" },
    { name: "R.P. Stephen Maria SOSOE", role: "Responsable des Traductions bibliques et liturgiques" },
  ],
  sacristie: {
    title: "Sacristie de la Cathédrale Sacré-Cœur",
    description:
      "La sacristie centrale de l'Archidiocèse, attenante à la Cathédrale Sacré-Cœur de Jésus à Lomé.",
    contact: "Cathédrale Sacré-Cœur — Lomé",
  },
};

// Décret 249a, pages 2 et 3. Les mandats des conseils sont distincts.
export const directeurCentreChrist = institution("Centre Christ Rédempteur")[0].name;
export const cdae = {
  title: "Conseil Diocésain pour les Affaires Économiques (CDAE)",
  description:
    "Le CDAE assiste l'Archevêque dans la gestion des biens temporels de l'Archidiocèse, conformément aux can. 492-494 du Code de Droit Canonique. Il s'appuie sur l'équipe de l'Économat diocésain.",
  president: {
    name: "S. Exc. Mgr Isaac-Jogues Kodjo Agbemenya GAGLO",
    role: "Président — Archevêque de Lomé",
  },
  members: [
    { name: "R.P. Richard FINI", role: "Membre du conseil" },
    { name: "R.P. Gaston AMOUZOU", role: "Membre du conseil" },
    { name: "R.P. Sylvestre TONOU", role: "Membre du conseil" },
  ],
  economat: {
    title: "Équipe de l'Économat",
    description:
      "L'Économat assure la gestion comptable et financière de l'Archidiocèse, l'administration du patrimoine et le soutien aux paroisses.",
    members: [
      { name: "R.P. Isidore SASSOU", role: "Économe" },
      { name: "R.P. Aurelio-Boris KOUDJONOU", role: "Économe adjoint" },
    ],
    contact: "Archevêché de Lomé — 561 rue Aniko Palako, B.P. 348, Lomé, Togo",
  },
};

// ============== SERVICES DIOCÉSAINS ==============

export const servicesData = {
  administratifs: {
    title: "Services administratifs",
    description:
      "Le secrétariat de l'Archevêché assure l'accueil du public, la gestion du courrier officiel et la coordination administrative au service de l'Archevêque et de la Curie.",
    contact: {
      adresse: "561 rue Aniko Palako (Brother home) — 1 BP 348 Lomé, Togo",
      telephone: "+228 22 21 22 72 · +228 22 21 82 00 · +228 97 02 50 10",
      email: "archlom@yahoo.fr",
      site: "www.archidiocesedelome.tg",
      horaires: "Lundi – Vendredi : 08h00 – 12h00 / 15h00 – 17h00",
    },
    secretariatArcheveche: [
      { name: "Sœur Judith AGBODJAN, OSA", role: "Secrétariat de l'Archevêché" },
      { name: "M. Lucien MATTY", role: "Secrétariat de l'Archevêché" },
    ],
    secretariatParticulier: [
      { name: "R.P. Victor SOUNI", role: "Secrétaire Particulier de l'Archevêque" },
    ],
    members: [
      { name: "Sœur Judith AGBODJAN, OSA", role: "Secrétariat de l'Archevêché" },
      { name: "M. Lucien MATTY", role: "Secrétariat de l'Archevêché" },
      { name: "R.P. Victor SOUNI", role: "Secrétaire Particulier de l'Archevêque" },
    ],
  },
  communications: {
    title: "Service des communications",
    description:
      "Le service diocésain des communications coordonne la présence médiatique de l'Église à Lomé : presse écrite, radio, audiovisuel, communication numérique et formation.",
    organes: [
      {
        title: "TV Spes — Télévision Catholique",
        desc: "La télévision catholique diocésaine, en cours de réorganisation.",
      },
      {
        title: "Bureau National de la Bible (BU.NA.B.)",
        desc: "Diffusion, traduction et animation autour de la Sainte Écriture.",
      },
      {
        title: "Conseil Diocésain pour les Communications Sociales",
        desc: "Organe consultatif réunissant les acteurs diocésains de la communication.",
      },
      {
        title: "Centre Christ Rédempteur",
        desc: "Pôle d'animation et de formation au service de la communication ecclésiale.",
      },
    ],
    members: [
      { name: "R.P. Gustave SANVEE", role: "Directeur de TV Spes — Responsable de l'équipe de réorganisation" },
      { name: "R.P. Placide TEFE", role: "Directeur du Bureau National de la Bible (BU.NA.B.)" },
      { name: "Rde Sr Gertrude du Sacré-Cœur JOHNSON (NDE)", role: "Présidente du Conseil Diocésain pour les Communications Sociales" },
      ...institution("Communications sociales").filter(r => r.role === "Chargé de communications"),
      { name: directeurCentreChrist, role: "Directeur du Centre Christ Rédempteur" },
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
        title: "Tribunal Ecclésiastique Diocésain",
        desc: "Statue sur les causes prévues par le droit canonique au sein de l'Archidiocèse.",
      },
      {
        title: "Tribunal Ecclésiastique Interdiocésain de Lomé (TEIL)",
        desc: "Instance interdiocésaine pour les causes matrimoniales et autres causes canoniques.",
      },
    ],
    members: [
      { name: "R.P. Séverin GAKPE", role: "Chancelier — Vicaire judiciaire et Coordinateur du Tribunal Diocésain" },
      { name: "R.P. Michel KANGNI", role: "Vice-Chancelier" },
      { name: "R.P. Charles KUZO", role: "Assesseur — Tribunal Ecclésiastique Diocésain" },
      { name: "Rde Sr Jacqueline-Michel ETOU", role: "Assesseur — Tribunal Ecclésiastique Diocésain" },
      { name: "R.P. David ABIOLA", role: "Secrétaire à temps partiel du TEIL" },
    ],
  },
  catechese: {
    title: "Service diocésain de la catéchèse",
    description:
      "Le service de la catéchèse accompagne l'éveil et l'approfondissement de la foi des fidèles à tous les âges de la vie, et coordonne la formation des catéchistes.",
    members: [
      { name: "R.P. Denis-Alain AHIADZIPE", role: "Directeur du Centre Catéchétique « Parole et Vie » — Secrétaire du Conseil Diocésain pour la Promotion de la Nouvelle Évangélisation et la Catéchèse" },
      { name: "R.P. Martin APETOH", role: "Directeur Diocésain de l'Enseignement Religieux" },
      { name: "R.P. Ambroise Marie MENSAH", role: "Directeur Diocésain de l'Enseignement Catholique" },
      { name: "R.P. Jean Prosper AGBAGNON (SVD)", role: "Recteur de l'Institut de Pédagogie Religieuse Saint Paul" },
      { name: "R.P. Pierre-Claver CHABI (SVD)", role: "Directeur Pédagogique de l'IPR Saint Paul" },
      { name: "R.P. Lambert TCHASSANTE (SVD)", role: "Directeur Académique de l'IPR Saint Paul" },
    ],
    centre: {
      title: "Centre Catéchétique « Parole et Vie »",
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
        members: [
          { name: "R.P. Emmanuel LAMADOKOU", role: "Secrétaire du Conseil Diocésain de la Famille" },
        ],
      },
      {
        title: "Pastorale des jeunes",
        desc: "Animation, formation et accompagnement spirituel des jeunes de l'Archidiocèse.",
        members: [
          { name: "R.P. Jacques-Philippe GAMISSO", role: "Coordinateur diocésain de la Pastorale des Jeunes" },
          { name: "R.P. Hermann HOUDJI", role: "Coordinateur diocésain Adjoint" },
        ],
      },
      {
        title: "Pastorale des vocations",
        desc: "Éveil, accompagnement et discernement des vocations sacerdotales et religieuses.",
        members: [
          { name: "R.P. Georges GBAFA", role: "Responsable diocésain des vocations — Secrétaire du Conseil Diocésain pour les Séminaires" },
          { name: "R.P. André LOGOSSOU", role: "Adjoint" },
          { name: "R.P. Darius ADJANGBA", role: "Membre" },
        ],
      },
    ],
  },
  sante: {
    title: "Pastorale de la santé",
    description:
      "La pastorale de la santé accompagne les malades, les soignants et les structures sanitaires catholiques de l'Archidiocèse, à travers les aumôneries hospitalières.",
    members: [
      { name: "R.P. Blaise DENAKPO", role: "Secrétaire du Service diocésain de la pastorale de la santé" },
      ...hopitaux,
    ],
  },
  caritas: {
    title: "OCDI-Caritas / Développement Humain Intégral",
    description:
      "L'Organisation de la Charité pour un Développement Intégral (OCDI-Caritas) met en œuvre la charité organisée de l'Église : action sociale, urgences, développement intégral et solidarité avec les plus pauvres.",
    members: [
      { name: "R.P. Thomas HENYO", role: "Secrétaire du Conseil Diocésain du Développement Humain Intégral (OCDI-Caritas)" },
      { name: "R.P. Alphonse GNININGAN", role: "Secrétaire Adjoint" },
    ],
    contact: {
      adresse: "OCDI-Caritas — Archevêché de Lomé, 561 rue Aniko Palako, B.P. 348",
      telephone: "+228 22 21 82 00",
      email: "archlom@yahoo.fr",
    },
  },
};

// ============== ŒUVRES, AUMÔNERIES, INSTITUTIONS ==============

export const oeuvresData = [
  {
    category: "Directions diocésaines",
    items: [
      "Direction Diocésaine de l'Enseignement Catholique — R.P. Ambroise Marie MENSAH",
      "Direction Diocésaine des Œuvres — " + equipe("Œuvres diocésaines"),
      "Direction Diocésaine des Œuvres Pontificales Missionnaires (OPM) — R.P. Isidore SASSOU",
      "Direction Diocésaine de l'Enseignement Religieux — R.P. Martin APETOH",
      "Centre Catéchétique « Parole et Vie » — R.P. Denis-Alain AHIADZIPE",
      "Bureau National de la Bible (BU.NA.B.) — R.P. Placide TEFE",
      "Télévision Catholique TV Spes — R.P. Gustave SANVEE",
      "Centre Christ Rédempteur — " + directeurCentreChrist,
      "Foyer sacerdotal — R.P. Séverin GAKPE",
    ],
  },
  {
    category: "Œuvres et Centres",
    items: [
      "Centre d'Éducation Spirituelle pour l'Apostolat Des Laïcs (CESAL) — " + equipe("CESAL"),
      "Maison Mgr Dosseh-Anyron — R.P. Gaston AMOUZOU, Modérateur · " + institution("Maison Mgr Dosseh").map(r=>r.name).join(", "),
      "Sanctuaire Notre-Dame des Sept Douleurs / Kovié — " + equipe("Sanctuaire Notre-Dame des Sept Douleurs · Kovié"),
      "Ermitage Saint Benoît — R.P. Antoine FADIKPE",
      "Œuvre de Solidarité Sacerdotale (OSS) — R.P. Robert KPOMADA, Responsable diocésain",
    ],
  },
  {
    category: "Séminaires & Formation",
    items: [
      ...formation.map(item => item.title + " — " + item.lead),
      "Institut de Pédagogie Religieuse Saint Paul — R.P. Jean Prosper AGBAGNON (SVD), Recteur",
    ],
  },
  {
    category: "Aumôneries spécialisées",
    items: [
      "Aumônerie de la Prison civile de Lomé (équipe sacerdotale de la Cathédrale)",
      "Aumônerie des Sœurs de Notre-Dame de l'Église (NDE) — R.P. Gaëtan GOUMEGOU ; Adjoint : R.P. Prosper LOKPO",
      ...hopitaux.map(h => h.role + " — " + h.name),
      "Aumônerie des Forces Armées Togolaises (FAT) — R.P. Magloire SOWAH",
      "Aumônerie de la Légion de Marie — R.P. Pierre AZIADOMEY",
      "Communauté Mère du Divin Amour — " + equipe("Communauté Mère du Divin Amour"),
      "Aumônerie du Sport — R.P. Louis Jean-Paul BOLY",
      "Aumônerie du Mouvement Cursillos — R.P. Abel WAMPA",
      "Aumônerie diocésaine du Renouveau Charismatique — R.P. David GBLAGODO",
      "Aumônerie de Stella Maris (Apostolat de la Mer) — R.P. Gustave SANVEE",
      "Aumônerie des Scouts et Guides — R.P. Hyacinthe SEGBE",
      "Aumônerie des CV/AV (Cœurs Vaillants / Âmes Vaillantes) — R.P. Joseph NOUVE ; Adjoint : R.P. Arnaud LOTSI",
      "Aumônerie de la J.E.C. (Jeunesse Étudiante Chrétienne) — R.P. Sylvestre Éloge AGBELEKPO-FIADZE ; Adjoint : R.P. Hermann HOUDJI",
      "Aumônerie de l'Association Jésus Miséricordieux — R.P. Alphonse GNININGAN",
      "Aumônerie du Noble Ordre des Chevaliers et Dames de Marshall — R.P. Claude d'ALMEIDA",
      "Aumônerie diocésaine de Milicia Christi — R.P. Jean-Pierre SADE",
      "Ordre de Saint Jean International — R.P. Narcisse WOGNON (Commanderie Suprême Subordonnée du Togo) ; R.P. Alphonse MENSAH-DAKU (Lomé-Est) ; R.P. François DOGA (Lomé-Ouest)",
    ],
  },
  {
    category: "Services interdiocésains & Œcuménisme",
    items: [
      "Conseil Diocésain pour l'Œcuménisme et le Dialogue Interreligieux — R.P. Rodrigue AMEGNIGNON, Secrétaire",
      "Service Diocésain de la Pastorale des Migrants et des Réfugiés — R.P. Gustave SANVEE, Secrétaire",
      "Coordination des prêtres en mission à l’étranger — " + zones.map(z => z.responsable + " (" + z.region + ")").join(", "),
      "Conseil Justice et Paix — " + equipe("Conseil Justice et Paix"),
      "Pénitencier diocésain — R.P. Rosario AGBALENYO",
      "Exorcisme diocésain — R.P. Grégoire AZIAMBLE-AMUZUVI",
    ],
  },
];
