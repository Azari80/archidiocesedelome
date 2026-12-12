// Référentiel transitoire de lecture, 249a (pp. 5–16) et 313 du 10 octobre.
// Les remplacements cessent quand les anciennes affectations ne sont plus présentes.
export const aliases: Record<string,string> = {
  "quasi-paroisse-saint-michel-archange-koudassi": "qp-st-michel-koudassi",
  "quasi-paroisse-christ-roi-apessito": "qp-christ-roi-apessito",
  "quasi-paroisse-sainte-therese-de-l-enfant-jesus-et-de-la-sainte-face-akepe": "qp-ste-therese-akepe",
  "communaute-chretienne-saint-jean-baptiste-tedo-ananissime": "cc-st-jean-baptiste-tedo"
};
const changes: Record<string,[number,string[],[string,string][]]> = {
  "marie-mere-redempteur-adidogome": [
    58,
    [
      "T.R.P. Donatien ATITSE",
      "R.P. Michel ESSEH"
    ],
    [
      [
        "R.P. Michel ESSEH",
        "Curé et supérieur"
      ]
    ]
  ],
  "jesus-misericordieux-amadahome": [
    59,
    [
      "R.P. Philippe MIFELGUINA"
    ],
    [
      [
        "R.P. Paul AMAGLO",
        "Curé"
      ]
    ]
  ],
  "regina-pacis-apedokoe": [
    60,
    [
      "R.P. Jean-Baptiste APOVO"
    ],
    [
      [
        "R.P. Prosper BONOU",
        "Vicaire"
      ]
    ]
  ],
  "st-jean-baptiste-yokoe": [
    61,
    [
      "R.P. Darius ADJANGBA",
      "R.P. Maxime da COSTA"
    ],
    [
      [
        "R.P. Johannes AZIABLI",
        "Curé"
      ],
      [
        "R.P. Stéphane SATCHI",
        "Vicaire"
      ]
    ]
  ],
  "nd-sacre-coeur-wonyome": [
    62,
    [
      "R.P. Victor SOUNI"
    ],
    [
      [
        "R.P. Gaston MIDAGBANDE",
        "Vicaire"
      ]
    ]
  ],
  "nd-misericorde-agblegan": [
    63,
    [
      "R.P. Cyrille NUKAFU"
    ],
    [
      [
        "R.P. Jean Diano TOYIMASSOUN",
        "Vicaire"
      ]
    ]
  ],
  "nd-perpetuel-secours-segbe": [
    65,
    [
      "R.P. Georges AMEDONOU",
      "R.P. Dieudonné KPODZO"
    ],
    [
      [
        "R.P. Gaston AMOUZOU",
        "Curé"
      ],
      [
        "R.P. Silvère AGOUZE-AZIATROGA",
        "Vicaire"
      ]
    ]
  ],
  "ste-rita-zossime": [
    66,
    [
      "R.P. Marcel ASINYO"
    ],
    [
      [
        "R.P. Gérard LAKOUSSAN",
        "Vicaire"
      ]
    ]
  ],
  "qp-nd-rosaire-agotime": [
    72,
    [
      "R.P. Arsène AFANTCHAO"
    ],
    [
      [
        "R.P. Olivier PADONOU",
        "Vicaire"
      ]
    ]
  ],
  "ste-croix-sanguera": [
    74,
    [
      "R.P. Jules GNININGAN",
      "R.P. Jean-Baptiste KITCHO",
      "R.P. Gilbert VONDOAME"
    ],
    [
      [
        "R.P. Magloire EKLU",
        "Vicaire"
      ],
      [
        "R.P. Frédéric AKEY",
        "Vicaire"
      ],
      [
        "R.P. Paul SEVI",
        "Résident"
      ]
    ]
  ],
  "nd-douleurs-kpalideve": [
    87,
    [
      "R.P. Jules ADJASSOU"
    ],
    [
      [
        "R.P. Ulrich Parfait ADJAKA",
        "Vicaire"
      ],
      [
        "R.P. Gérard NYAKU",
        "Vicaire et responsable de la communauté de Gblainvié"
      ]
    ]
  ],
  "christ-roi-adetikope": [
    89,
    [
      "R.P. Isidore SASSOU (Curé Doyen)",
      "R.P. Georges GABA",
      "R.P. Thibault Marie NYONATOR",
      "R.P. Abel WAMPA"
    ],
    [
      [
        "R.P. Aurélien MIENSO-BENISSAN",
        "Curé doyen"
      ],
      [
        "R.P. Jacques GUEZO",
        "Vicaire"
      ],
      [
        "R.P. Abel WAMPA",
        "Responsable de la communauté de Kladjémé"
      ],
      [
        "R.P. Jean-Paul BOLY",
        "Responsable de la communauté d’Anyavé"
      ]
    ]
  ],
  "st-esprit-atitoe-deme": [
    91,
    [
      "R.P. Prosper BONOU",
      "R.P. Patrick EGOU",
      "R.P. Basile GBEMOU"
    ],
    [
      [
        "R.P. Charles PADARO",
        "Vicaire"
      ],
      [
        "R.P. Emmanuel SANVI",
        "Vicaire"
      ]
    ]
  ],
  "sacre-coeur-adangbe": [
    92,
    [
      "R.P. Sylvain HENE"
    ],
    [
      [
        "R.P. Jules ADJASSOU",
        "Curé"
      ]
    ]
  ],
  "cc-st-esprit-anyave": [
    96,
    [
      "R.P. Abel WAMPA"
    ],
    [
      [
        "R.P. Jean-Paul BOLY",
        "Responsable"
      ]
    ]
  ],
  "ste-famille-agbelouve": [
    99,
    [
      "R.P. Eric BADABADI",
      "R.P. Hyacinthe SEGBE"
    ],
    [
      [
        "R.P. René Alexandre ASSOGBA",
        "Vicaire (Communauté de l’Emmanuel)"
      ],
      [
        "Abbé Anselme AWAYIWOU",
        "Diacre stagiaire"
      ]
    ]
  ],
  "st-antoine-gape-centre": [
    100,
    [
      "R.P. Sanctus DEGBE",
      "R.P. Jean Luc GAKPE"
    ],
    [
      [
        "R.P. Valère AGO-AKUMEY",
        "Vicaire"
      ]
    ]
  ],
  "marie-reine-akpakpedome": [
    101,
    [
      "R.P. Olivier PADONOU"
    ],
    [
      [
        "R.P. Benoît ETSE",
        "Vicaire"
      ]
    ]
  ],
  "qp-st-juan-diego-klokpoe": [
    106,
    [
      "R.P. Rodrigue-Philippe HAVON"
    ],
    [
      [
        "R.P. Fernando ADJETE",
        "Vicaire"
      ]
    ]
  ],
  "sacre-coeur-abobo": [
    109,
    [
      "R.P. Julien SASSOU"
    ],
    [
      [
        "R.P. Augustin DIATA",
        "Vicaire"
      ]
    ]
  ],
  "st-joseph-kpome": [
    110,
    [
      "R.P. Pierre DJALIKPO MAMA"
    ],
    [
      [
        "R.P. Étienne Paul ESSOH",
        "Vicaire"
      ]
    ]
  ],
  "nd-douleurs-kpogame": [
    111,
    [
      "R.P. Jérémie KAVEGE",
      "R.P. Francis Apollinaire ZONYRAH"
    ],
    [
      [
        "R.P. Michel ATISSO",
        "Curé"
      ],
      [
        "R.P. Isaac AMEDZOAME",
        "Vicaire"
      ]
    ]
  ],
  "ste-therese-aveta-lowoe": [
    117,
    [
      "R.P. Matthieu SODJINOU"
    ],
    [
      [
        "R.P. Jean AGBO",
        "Vicaire"
      ]
    ]
  ],
  "nd-assomption-assahoun": [
    120,
    [
      "R.P. Frédéric AKE"
    ],
    [
      [
        "R.P. Gérard AMANOU",
        "Vicaire"
      ],
      [
        "R.P. François Germain KOUGNIMA",
        "Vicaire"
      ]
    ]
  ],
  "sacre-coeur-keve": [
    122,
    [
      "R.P. Pascal FOLLY-NOTSRON"
    ],
    [
      [
        "R.P. Michel AKAKPO",
        "Vicaire"
      ]
    ]
  ],
  "st-joseph-kovie-sevexo": [
    126,
    [
      "R.P. Cyrille KOUASSI"
    ],
    [
      [
        "R.P. David DOUTI",
        "Vicaire"
      ]
    ]
  ],
  "immaculee-zogbepime": [
    128,
    [
      "R.P. Julien NOMANYO"
    ],
    [
      [
        "R.P. Pierre WOUIKPO",
        "Curé"
      ]
    ]
  ]
};
const titles: Record<string,Record<string,[string,string]>> = {
  "christ-roi-kodzoviakope": {
    "R.P. Méchisédeck KOUMAZAN (Curé Doyen)": [
      "R.P. Melchisédech KOUMAZAN",
      "Curé doyen"
    ]
  },
  "st-jean-baptiste-dzia": {
    "R.P. Sylvestre Éloge AGBELEKPO-FIADZE": [
      "R.P. Sylvestre Éloge AGBELEKPO-FIADZE",
      "Curé doyen"
    ]
  },
  "sts-martyrs-uganda-tokoin": {
    "R.P. Benoît AMEGAN-HEGBOR (Curé Doyen)": [
      "R.P. Benoît AMEGAN-HEGBOR",
      "Curé doyen"
    ],
    "R.P. Norbert KOLA": [
      "R.P. Norbert KOLA",
      "Vicaire (étudiant)"
    ]
  },
  "marie-reine-apotres-vakpossito": {
    "R.P. Boniface SEGBEDJI": [
      "R.P. Boniface SEGBEDJI",
      "Curé doyen"
    ]
  },
  "nd-sacre-coeur-wonyome": {
    "R.P. Placide TEFE": [
      "R.P. Placide TEFE",
      "Curé doyen"
    ]
  },
  "ste-croix-sanguera": {
    "R.P. Justin AGBANOUVI": [
      "R.P. Justin AGBANOUVI",
      "Curé doyen"
    ]
  },
  "ste-famille-agbelouve": {
    "R.P. Marc PENOUKOU (Curé Doyen)": [
      "R.P. Marc PENOUKOU",
      "Curé doyen"
    ]
  },
  "st-joseph-kpome": {
    "R.P. Jean-Noël AKPABIE (Curé Doyen)": [
      "R.P. Jean-Noël AKPABIE",
      "Curé doyen"
    ]
  },
  "st-boniface-kovie": {
    "R.P. Joseph DZOKPEY": [
      "R.P. Joseph DZOKPEY",
      "Curé doyen"
    ]
  },
  "qp-st-esprit-balissime": {
    "R.P. Jean AMEGNEKOU": [
      "R.P. Jean AMEGNEKOU",
      "Quasi-curé"
    ]
  },
  "qp-st-michel-kleme": {
    "R.P. Dominique ASSIGNON": [
      "R.P. Dominique ASSIGNON",
      "Quasi-curé"
    ]
  },
  "qp-virgo-potens-logogome": {
    "R.P. Florentin TOKOU": [
      "R.P. Florentin TOKOU",
      "Quasi-curé"
    ]
  },
  "qp-nd-rosaire-agotime": {
    "R.P. Marie-Athanase ATTIGNON": [
      "R.P. Marie-Athanase ATTIGNON",
      "Quasi-curé"
    ]
  },
  "qp-st-daniel-comboni-avedji": {
    "R.P. Saturnin POGNON": [
      "R.P. Saturnin POGNON",
      "Quasi-curé"
    ]
  },
  "qp-christ-roi-dalave": {
    "R.P. Richard Benedictus MAWUSSI": [
      "R.P. Richard Benedictus MAWUSSI",
      "Quasi-curé"
    ]
  },
  "qp-ste-therese-avila-gati": {
    "R.P. Toussaint ADUAYI-AKUE": [
      "R.P. Toussaint ADUAYI-AKUE",
      "Quasi-curé"
    ]
  },
  "cc-marie-reine-anges-deme": {
    "R.P. Basile GBEMOU": [
      "R.P. Basile GBEMOU",
      "Quasi-curé"
    ]
  },
  "qp-sts-pierre-paul-agbodzekpo": {
    "R.P. Samuel ATTIVI": [
      "R.P. Samuel ATTIVI",
      "Quasi-curé"
    ]
  },
  "qp-nd-assomption-gamelili": {
    "R.P. Jean Jacques TOUDEKA": [
      "R.P. Jean Jacques TOUDEKA",
      "Quasi-curé"
    ]
  },
  "qp-st-juan-diego-klokpoe": {
    "R.P. Adelphe Jules HOUNKPATI": [
      "R.P. Adelphe Jules HOUNKPATI",
      "Quasi-curé"
    ]
  },
  "quasi-paroisse-sainte-therese-enfant-jesus-nyassive": {
    "Jean-Luc GAKPE": [
      "Jean-Luc GAKPE",
      "Quasi-curé"
    ]
  },
  "qp-nd-rosaire-klobateme": {
    "R.P. Olivier Valère AJAVON": [
      "R.P. Olivier Valère AJAVON",
      "Quasi-curé"
    ]
  },
  "qp-st-christophe-abolave": {
    "R.P. Paul Herbert NOMANYO": [
      "R.P. Paul Herbert NOMANYO",
      "Quasi-curé"
    ]
  },
  "qp-st-augustin-atti-atovou": {
    "R.P. Julien DEGBOE": [
      "R.P. Julien DEGBOE",
      "Quasi-curé"
    ]
  },
  "qp-st-esprit-tovegan": {
    "R.P. Daniel WEMEGAN": [
      "R.P. Daniel WEMEGAN",
      "Quasi-curé"
    ]
  },
  "qp-st-michel-koudassi": {
    "R.P. Thibaut EDOH": [
      "R.P. Thibaut EDOH",
      "Quasi-curé"
    ]
  },
  "qp-christ-roi-apessito": {
    "R.P. Jean-François DJONDO": [
      "R.P. Jean-François DJONDO",
      "Quasi-curé"
    ]
  },
  "qp-ste-therese-akepe": {
    "R.P. Thierry DAYOU": [
      "R.P. Thierry DAYOU",
      "Quasi-curé"
    ]
  },
  "cathedrale": {
    "Mgr Laurent KPOGO, Administrateur": [
      "Mgr Laurent KPOGO",
      "Administrateur"
    ]
  },
  "saint-antoine-hanoukope": {
    "R.P. Albert AMEDOKOU": [
      "R.P. Albert AMEDOKOU",
      "Vicaire dominical"
    ]
  },
  "saint-pierre-bassadji": {
    "R.P. Stephen Maria SOSOE": [
      "R.P. Stephen Maria SOSOE",
      "Vicaire dominical"
    ]
  },
  "communaute-anglophone": {
    "R.P. Cyril OKEREKE": [
      "R.P. Cyril OKEREKE",
      "Aumônier"
    ]
  },
  "cristo-risorto": {
    "R.P. Jean-François DOSSOU-YOVO": [
      "R.P. Jean-François DOSSOU-YOVO",
      "Curé et enseignant au Collège Saint Joseph"
    ],
    "R.P. Georgio BENTHO": [
      "R.P. Georgio BENTHO",
      "Résident (étudiant)"
    ]
  },
  "nd-sous-croix-agbalepedogan": {
    "R.P. Grégoire AGBALEVON": [
      "R.P. Grégoire AGBALEVON",
      "Curé"
    ]
  },
  "cc-saints-pierre-et-paul-kladjeme": {
    "R.P. Abel WAMPA": [
      "R.P. Abel WAMPA",
      "Responsable"
    ]
  },
  "cc-sainte-trinite-gblainvie": {
    "R.P. Gérard NYAKU": [
      "R.P. Gérard NYAKU",
      "Responsable"
    ]
  },
  "cc-saint-thomas-gape-kpedzi-abidikope": {
    "R.P. François DOGA": [
      "R.P. François DOGA",
      "Responsable"
    ]
  },
  "sacre-coeur-abobo": {
    "R.P. Joseph TOSSOUVI, Administrateur": [
      "R.P. Joseph TOSSOUVI",
      "Administrateur"
    ]
  },
  "nd-perpetuel-secours-zegle": {
    "R.P. Marcellino KUEGAH": [
      "R.P. Marcellino KUEGAH",
      "Vicaire dominical (étudiant)"
    ]
  },
  "sts-pierre-paul-noepe": {
    "R.P. Gaëtan GOUMEGOU": [
      "R.P. Gaëtan GOUMEGOU",
      "Aumônier des Sœurs NDE"
    ],
    "R.P. Prosper LOKPO": [
      "R.P. Prosper LOKPO",
      "Vicaire et aumônier adjoint des Sœurs NDE"
    ]
  },
  "cc-st-jean-baptiste-tedo": {
    "R.P. Joseph DZOKPEY": [
      "R.P. Joseph DZOKPEY",
      "Responsable, curé de Kovié"
    ]
  },
  "ste-therese-kegue": {
    "R.P. Mathias AGLOMI": [
      "R.P. Mathias AGLOMI",
      "Vicaire (étudiant)"
    ],
    "R.P. Honoré KOTOTCHI": [
      "R.P. Honoré KOTOTCHI",
      "Vicaire (étudiant)"
    ]
  },
  "ste-famille-attiegou1": {
    "R.P. François KPANDE-ADZRARE": [
      "R.P. François KPANDE-ADZRARE",
      "Vicaire (étudiant)"
    ]
  },
  "st-kisito-doumassesse": {
    "R.P. Félix YEMONDA": [
      "R.P. Félix YEMONDA",
      "Vicaire (étudiant)"
    ]
  },
  "jesus-misericordieux-amadahome": {
    "R.P. Jean Bosco KETEHOULI": [
      "R.P. Jean Bosco KETEHOULI",
      "Vicaire (étudiant)"
    ]
  },
  "nd-perpetuel-secours-segbe": {
    "R.P. Esaïe Pacôme AVULETEY": [
      "R.P. Esaïe Pacôme AVULETEY",
      "Vicaire (étudiant)"
    ]
  }
};
const quasi = new Set(["cc-st-jean-baptiste-cacaveli","cc-marie-reine-anges-deme"]);

export function directory<T extends {slug:string; name:string; type?:string}>(rows:T[]):T[] {
  const grouped = new Map(rows.map(r => [r.slug,r]));
  for (const [alias,canonical] of Object.entries(aliases)) {
    const old = grouped.get(alias), current = grouped.get(canonical);
    if (!old || !current) continue;
    const merged = {...current};
    for (const key of Object.keys(old) as (keyof T)[]) {
      if (merged[key] == null || merged[key] === "") merged[key] = old[key];
    }
    grouped.set(canonical,merged);
    grouped.delete(alias);
  }
  return Array.from(grouped.values(),r => quasi.has(r.slug) && r.name.startsWith("Communauté")
    ? {...r,type:"quasi-paroisse",name:r.name.replace(/^Communauté Chrétienne/, "Quasi-paroisse")}
    : r);
}

type Member = { full_name:string; fonction_canonique?:string|null; role?:string; id?:string|number };
export function publishedTeam(slug:string,rows:Member[]):Member[] {
  const patch = changes[slug];
  let result = rows.map(row => {
    const entry = titles[slug]?.[row.full_name];
    return entry ? {...row,full_name:entry[0],fonction_canonique:entry[1]} : row;
  });
  if (patch) {
    const [number,remove,add] = patch;
    if (remove.every(name => rows.some(r => r.full_name === name))) {
      result = result.filter(r => !remove.includes(r.full_name));
      for (const [full_name,fonction_canonique] of add) {
        if (!result.some(r => r.full_name === full_name)) result.push({
          full_name,fonction_canonique,id: number+"-"+full_name
        });
      }
    }
  }
  const rank = (m:Member) => /^(Curé|Quasi-curé|Administrateur)/i.test(m.fonction_canonique || m.role || "") ||
    (!m.fonction_canonique && m.role==="cure") ? 0 : 1;
  return result.sort((a,b)=>rank(a)-rank(b));
}
