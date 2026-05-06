// Seed paroisses & doyennés depuis le décret N°340/2025
import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const slugify = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

type P = { id: string; nom: string; cure: string; vicaires?: string[]; patron?: string; adresse?: string; type?: string };
type D = { id: string; nom: string; doyen?: string; description?: string; paroisses: P[] };

// Données embarquées du décret 2025
const DOYENNES: D[] = [
  { id: "lome-centre", nom: "I. Doyenné de Lomé-Centre", doyen: "R.P. Johannes AZIABLI", description: "Cathédrale Sacré-Cœur, cœur spirituel de l'Archidiocèse.",
    paroisses: [
      { id: "cathedrale", nom: "Paroisse Cathédrale Sacré-Cœur de Jésus", cure: "Mgr Laurent KPOGO, Administrateur", vicaires: ["R.P. Charles AGBENEY", "R.P. Jacques EBIZO", "R.P. Parfait EGLE"], patron: "Sacré-Cœur de Jésus", adresse: "Rue de la Marina, Lomé-Centre" },
      { id: "saint-augustin-amutive", nom: "Paroisse Saint Augustin / Amutivé", cure: "R.P. Michel AFOMALE", vicaires: ["R.P. Dieudonné SIABI", "R.P. François DOGA", "Abbé Pierre KODZA"], patron: "Saint Augustin" },
      { id: "immaculee-nyekonakpoe", nom: "Paroisse Immaculée Conception / Nyékonakpoè", cure: "R.P. Pierre NOAGBODJI", vicaires: ["R.P. Jacques GUEZO", "R.P. Arnaud GBOLOVI"] },
      { id: "saint-antoine-hanoukope", nom: "Paroisse Saint Antoine de Padoue / Hanoukopé (OFM)", cure: "R.P. Didier KOUBLANOU", vicaires: ["R.P. Luc ASHORGBOR", "R.P. Gédéon LUTONDO", "R.P. Albert AMEDOKOU"] },
      { id: "christ-roi-kodzoviakope", nom: "Paroisse Christ-Roi / Kodzoviakopé", cure: "R.P. Johannes AZIABLI (Curé Doyen)", vicaires: ["R.P. Boniface GBEDZE", "R.P. Valère AGO-AKUMEY", "R.P. Michel KANGNI"] },
      { id: "saint-pierre-bassadji", nom: "Paroisse Saint Pierre Apôtre / Bassadji", cure: "R.P. Jean-Michel ATTISSO", vicaires: ["R.P. Stephen Maria SOSOE", "R.P. Benoît ETSE"] },
      { id: "communaute-anglophone", nom: "Communauté Anglophone / Foyer Pie XII", cure: "R.P. Cyril OKEREKE", type: "communaute" },
    ]},
  { id: "lome-nord-1", nom: "II. Doyenné de Lomé-Nord 1 (Hédzranawoé)", paroisses: [
    { id: "cristo-risorto", nom: "Paroisse Cristo Risorto / Hédzranawoé", cure: "R.P. Jean-François DOSSOU-YOVO", vicaires: ["R.P. Isaac AMEDZOAME", "R.P. David ABIOLA", "R.P. Georgio BENTHO"] },
    { id: "ste-therese-kegue", nom: "Paroisse Sainte Thérèse de l'Enfant-Jésus / Kégué", cure: "R.P. Raoul N'SOUGAN", vicaires: ["R.P. Mathias AGLOMI", "R.P. Honoré KOTOTCHI"] },
    { id: "ste-famille-attiegou1", nom: "Paroisse Sainte Famille / Attiégou I", cure: "R.P. Ignace KPOTOGBEY", vicaires: ["R.P. Fernando ADJETE", "R.P. François KPANDE-ADZRARE"] },
    { id: "st-jean-baptiste-dzia", nom: "Paroisse Saint Jean Baptiste / Hédzranawoé-Dzia", cure: "R.P. Sylvestre Éloge AGBELEKPO-FIADZE", vicaires: ["R.P. Ignace BORONA"] },
    { id: "nd-misericorde-attiegou2", nom: "Paroisse Notre Dame de la Miséricorde / Attiégou II", cure: "R.P. Melchisédeck KOUMAZAN", vicaires: ["R.P. Hugues NYASE"] },
    { id: "nd-liban", nom: "Paroisse Notre Dame du Liban (Rite Maronite)", cure: "R.P. Charbel SAADEH" },
  ]},
  { id: "lome-nord-2", nom: "III. Doyenné de Lomé-Nord 2 (Tokoin)", doyen: "R.P. Benoît AMEGAN-HEGBOR", paroisses: [
    { id: "sts-martyrs-uganda-tokoin", nom: "Paroisse Saints Martyrs de l'Uganda / Tokoin", cure: "R.P. Benoît AMEGAN-HEGBOR (Curé Doyen)", vicaires: ["R.P. Stanislas HAYIBO", "R.P. Jean-Hugues DASSI", "R.P. Philippe VONDOAME"] },
    { id: "sacre-coeur-junior", nom: "Paroisse Sacré-Cœur Junior / Tokoin-Est", cure: "R.P. Michel BADAGBOR", vicaires: ["R.P. Gérard AMANOU", "R.P. Charles PADARO"] },
    { id: "st-michel-casablanca", nom: "Paroisse Saint Michel Archange / Tokoin-Casablanca", cure: "R.P. Jean-Claude ATANDJI", vicaires: ["R.P. Simon AMOUZOUVI"] },
    { id: "st-kisito-doumassesse", nom: "Paroisse Saint Kisito / Tokoin-Doumassessé", cure: "R.P. Narcisse WOGNON", vicaires: ["R.P. Magloire EKLOU", "R.P. Didier ATIYOE", "R.P. Sylvain GAMON", "R.P. Félix YEMONDA"] },
    { id: "ste-rita-wuiti", nom: "Paroisse Sainte Rita / Tokoin-Wuiti", cure: "R.P. Eugène AHADJI", vicaires: ["R.P. Hermann HOUDJI", "R.P. Innocent GOKA"] },
    { id: "nd-paix-novissi", nom: "Paroisse Notre Dame de la Paix / Tokoin-Novissi", cure: "R.P. Léon AMEGATSE", vicaires: ["R.P. Christophe AGBOVON"] },
    { id: "st-jean-apotre-csj", nom: "Paroisse Universitaire Saint Jean Apôtre (CSJ)", cure: "R.P. Marc FOLIVI (Modérateur)", vicaires: ["R.P. Marie Van OGOU", "R.P. Jean Gabriel ANEYOU", "R.P. Joseph NEKAM", "R.P. Lazare NASSABE"] },
  ]},
  { id: "lome-est-1", nom: "IV. Doyenné de Lomé-Est 1 (Bè)", doyen: "R.P. Alphonse Marie MENSAH-DAKU", paroisses: [
    { id: "marie-reine-monde-be", nom: "Paroisse Marie Reine du Monde / Bè-Apéyémé", cure: "R.P. Paul Sèvi MESSAN", vicaires: ["R.P. Augustin ZANKLI", "R.P. Jean-Claude AFANOU", "R.P. Jean-Marie HONSOU-BOTOKOUNA", "R.P. Serge Emmanuel DOTSU"] },
    { id: "ste-maria-goretti-bekpota", nom: "Paroisse Sainte Maria Goretti / Bè-Kpota", cure: "R.P. Léopold AGBLETO", vicaires: ["R.P. Paul AGBEDESSI", "R.P. Eric-Raoul AGOKPINZIN"] },
    { id: "st-antoine-adakpame", nom: "Paroisse Saint Antoine de Padoue / Adakpamé", cure: "R.P. Emmanuel LAMADOKOU", vicaires: ["R.P. Maximin AWASSIMI", "R.P. Innocent HOGRA"] },
    { id: "st-dominique-savio-anfame", nom: "Paroisse Saint Dominique Savio / Anfamé", cure: "R.P. Alphonse Marie MENSAH-DAKU (Curé Doyen)", vicaires: ["R.P. Augustin DIATA", "R.P. Stéphane SATCHI"] },
    { id: "nd-lourdes-be-adidome", nom: "Paroisse Notre Dame de Lourdes / Bè-Adidomé", cure: "R.P. Jean-Baptiste ALADE", vicaires: ["R.P. Martin AKOLLY", "R.P. Aimé KASSE"] },
    { id: "maria-auxiliadora-gbenyedzi", nom: "Paroisse Maria Auxiliadora / Gbényédzi (SDB)", cure: "R.P. Jacques NAGALO", vicaires: ["R.P. Raoul AGBEGNINOU", "R.P. Blaise SEGNA", "R.P. Boris TOGBE", "R.P. Christophe AMOUSSOUVI"] },
    { id: "st-benoit-akodessewa", nom: "Paroisse Saint Benoît / Akodéssewa (SDB)", cure: "R.P. Georges KOEVI", vicaires: ["R.P. Paul SORO", "R.P. Dominique HOUNSOUNOU", "R.P. Ferdinand GABIAM"] },
  ]},
  { id: "lome-est-2", nom: "V. Doyenné de Lomé-Est 2 (Baguida)", paroisses: [
    { id: "ste-lucie-baguida", nom: "Paroisse Sainte Lucie / Baguida", cure: "T.R.P. Gratien Stanislas AKOUETE", vicaires: ["R.P. Laurent Main de Dieu AKPOTO", "R.P. Victoire-Antoine GAGLOZOU"] },
    { id: "st-joseph-avepozo", nom: "Paroisse Saint Joseph / Avépozo", cure: "R.P. Pierre AZIADOMEY", vicaires: ["R.P. Hubert BALEBAKO", "R.P. Rodolphe ADJAMAGBO"] },
    { id: "ste-therese-adamavo", nom: "Paroisse Ste Thérèse / Adamavo (SMA)", cure: "R.P. Odilon AMENYAGLO", vicaires: ["R.P. Vincent DOMFEH", "R.P. Richard HONKOU", "R.P. Valéry AGUH"] },
    { id: "sts-pierre-paul-kagome", nom: "Paroisse Saints Pierre et Paul / Kagomé", cure: "R.P. Célestin AMAGLO", vicaires: ["R.P. Joseph KOTOLBENA"] },
    { id: "nd-perpetuel-secours-agodeke", nom: "Paroisse Notre Dame du Perpétuel Secours / Agodéké-Kpogan (SMA)", cure: "R.P. Elisée ATTIOGBE", vicaires: ["R.P. Léger Cyriaque KOURTOUA", "R.P. Nestor BUTANDU"] },
    { id: "jesus-misericordieux-avepozo-kpota", nom: "Paroisse Jésus Miséricordieux / Avépozo-Kpota (SMA)", cure: "R.P. Walter WOAMEDE", vicaires: ["R.P. Biswajit Nayak AMBRUJ NAYAK"] },
    { id: "st-jean-bosco-kangnikope", nom: "Paroisse Saint Jean-Bosco / Kangnikopé", cure: "R.P. Albert SOLAHOUE", vicaires: ["R.P. Jean-Baptiste KOSSI"] },
    { id: "qp-nd-trinite-afanoukope", nom: "Quasi-paroisse Notre Dame de la Trinité / Afanoukopé (SMA)", cure: "R.P. Auracio TEGBUI", vicaires: ["R.P. Marc Modeste ABIDJO"], type: "quasi-paroisse" },
    { id: "qp-nd-assomption-lom-nava", nom: "Quasi-paroisse Notre Dame de l'Assomption / Lom-Nava", cure: "R.P. Augustin AMETONAGNON", type: "quasi-paroisse" },
    { id: "qp-st-michel-devego", nom: "Quasi-paroisse Saint Michel Archange / Dévégo", cure: "R.P. Elysée MENSAH-AHADJI", type: "quasi-paroisse" },
  ]},
  { id: "lome-ouest-1", nom: "VI. Doyenné de Lomé-Ouest 1 (Klikamé)", doyen: "R.P. Grégoire AGBALEVON", paroisses: [
    { id: "nd-redemption-klikame", nom: "Paroisse Notre Dame de la Rédemption / Bè-Klikamé", cure: "R.P. Désiré Arsène KPODAR", vicaires: ["R.P. Wilfried Honoré ATTISSO", "R.P. Didier KOUARFATE", "R.P. David DOUTI"] },
    { id: "st-esprit-totsi", nom: "Paroisse Saint Esprit / Totsi", cure: "R.P. Célestin AGBOGLO", vicaires: ["R.P. Jacques GBEVE", "R.P. Ulrich APAWOU", "R.P. Aurélio-Boris KOUDJONOU"] },
    { id: "nd-sous-croix-agbalepedogan", nom: "Paroisse Notre Dame sous la Croix / Agbalépédogan (SVD)", cure: "R.P. Grégoire AGBALEVON (Curé Doyen)", vicaires: ["R.P. Ludovic AMOUZOU", "R.P. Roméo YEMSO"] },
    { id: "st-paul-aflao-avenou", nom: "Paroisse Saint Paul d'Aflao / Avenou", cure: "R.P. Claude d'ALMEIDA", vicaires: ["R.P. Serge Fabrice HOUSSOUNOUKPE", "R.P. Jean AGBO"] },
    { id: "nd-fatima-avedzi", nom: "Paroisse Notre Dame de Fatima / Avédzi", cure: "R.P. André LOGOSSOU", vicaires: ["R.P. Pierre Fourrier KOUASSI", "R.P. Emmanuel SIMONS de FANTI"] },
    { id: "coeur-immacule-marie-telessou", nom: "Paroisse Cœur Immaculé de Marie / Téléssou", cure: "R.P. Philippe TOGAN", vicaires: ["R.P. Gérard NYAKU"] },
    { id: "marie-reine-apotres-vakpossito", nom: "Paroisse Marie Reine des Apôtres / Vakpossito", cure: "R.P. Boniface SEGBEDJI", vicaires: ["R.P. Norbert KOLA", "R.P. Francis MATTY", "R.P. Honoré SOWOU"] },
    { id: "cc-st-jean-baptiste-cacaveli", nom: "Communauté Chrétienne Saint Jean Baptiste de La Salle / Cacaveli (SVD)", cure: "R.P. Ludovic AMOUZOU", type: "communaute" },
  ]},
  { id: "lome-ouest-2", nom: "VII. Doyenné de Lomé-Ouest 2 (Agoè-Nyivé)", paroisses: [
    { id: "marie-theotokos-agoe", nom: "Paroisse Marie Theotokos / Agoè-Nyivé (SVD)", cure: "R.P. Pierre-Claver CHABI", vicaires: ["R.P. Modeste-Claude MOLEME", "R.P. Martin GOUNA", "R.P. Francis Lindsey TAEZA"] },
    { id: "jesus-bon-pasteur-assiyeye", nom: "Paroisse Jésus Bon Pasteur / Agoè-Assiyéyé", cure: "R.P. Sylvain DORGBLEY", vicaires: ["R.P. Sylvestre TONOU", "R.P. François-Germain KOUGNIMA", "R.P. Oswald d'ALMEIDA", "R.P. Emmanuel SAPE"] },
    { id: "ste-madeleine-canossa-kove", nom: "Paroisse Sainte Madeleine de Canossa / Kové", cure: "R.P. Luc HODJI", vicaires: ["R.P. Paul TAMEKLOE", "R.P. Bernard AMEDZOAME"] },
    { id: "ste-josephine-bakhita-sogbossito", nom: "Paroisse Sainte Joséphine Bakhita / Sogbossito (Don Orione)", cure: "R.P. Gaston KINDOU", vicaires: ["R.P. Cyprien SAMEBENA", "R.P. Hilaire ALOU"] },
    { id: "st-ignace-logope", nom: "Paroisse Saint Ignace / Logopé", cure: "R.P. Alex-Eugène DOMINGO", vicaires: ["R.P. Etienne Paul ESSOH"] },
    { id: "st-joseph-togblekope", nom: "Paroisse Saint Joseph / Togblékopé", cure: "R.P. Antoine Julien ANATO", vicaires: ["R.P. Martin MAGNON"] },
    { id: "corpus-christi-cacaveli", nom: "Paroisse Corpus Christi / Cacaveli (SVD)", cure: "R.P. Peter ACCORDER", vicaires: ["R.P. Prosper Samson DOUVON"] },
    { id: "nd-paix-zongo", nom: "Paroisse Notre Dame de la Paix / Zongo", cure: "R.P. Nestor BADJOGOU", vicaires: ["R.P. Juste EDEH"] },
    { id: "nd-assomption-demakpoe", nom: "Paroisse Notre Dame de l'Assomption / Agoè-Démakpoé-Apégnigbi", cure: "R.P. Emmanuel MAWUSI", vicaires: ["R.P. Fabrice ATTISSO"] },
    { id: "qp-st-arnold-fidokpui", nom: "Quasi-paroisse Saint Arnold Janssen / Fidokpui Sivédomé (SVD)", cure: "R.P. Modest-Claude MOLEME", type: "quasi-paroisse" },
    { id: "cc-st-joseph-freinademetz-alinka", nom: "Communauté Chrétienne Saint Joseph Freinademetz / Alinka", cure: "Sous supervision du Curé de Togblékopé", type: "communaute" },
    { id: "cc-st-jean-paul-ii-dikame", nom: "Communauté Chrétienne Saint Jean Paul II / Dikamé", cure: "Sous supervision du Curé d'Agoè-Nyivé", type: "communaute" },
  ]},
  { id: "lome-ouest-3", nom: "VIII. Doyenné de Lomé-Ouest 3 (Adidogomé)", paroisses: [
    { id: "marie-mere-redempteur-adidogome", nom: "Paroisse Marie Mère du Rédempteur / Adidogomé (MCCJ)", cure: "T.R.P. Donatien ATITSE", vicaires: ["R.P. Michel ESSEH", "R.P. Yves GBENOU", "R.P. Gilver CALONGOS MASCULAN"] },
    { id: "jesus-misericordieux-amadahome", nom: "Paroisse Jésus Miséricordieux / Amadahomé", cure: "R.P. Philippe MIFELGUINA", vicaires: ["R.P. Stéphane-Géraud ZIGGAR", "R.P. Jean Bosco KETEHOULI"] },
    { id: "regina-pacis-apedokoe", nom: "Paroisse Sancta Maria Regina Pacis / Apédokoé", cure: "R.P. Georges GBAFA", vicaires: ["R.P. Jean-Baptiste APOVO", "R.P. Jean Damascène Philippe AFETOKOU"] },
    { id: "st-jean-baptiste-yokoe", nom: "Paroisse Saint Jean-Baptiste / Yokoé", cure: "R.P. Darius ADJANGBA", vicaires: ["R.P. Maxime da COSTA"] },
    { id: "nd-sacre-coeur-wonyome", nom: "Paroisse Notre Dame du Sacré-Cœur / Wonyomé", cure: "R.P. Placide TEFE", vicaires: ["R.P. Gabriel ASSADI", "R.P. Victor SOUNI"] },
    { id: "nd-misericorde-agblegan", nom: "Paroisse Notre Dame de la Miséricorde / Agblégan", cure: "R.P. Romain NAYO", vicaires: ["R.P. Cyrille NUKAFU"] },
    { id: "medaille-miraculeuse-kohe", nom: "Paroisse Médaille Miraculeuse / Kohé", cure: "R.P. David SOSSOU", vicaires: ["R.P. Ghislain AMAGLO"] },
    { id: "nd-perpetuel-secours-segbe", nom: "Paroisse Notre Dame du Perpétuel Secours / Segbé", cure: "R.P. Georges AMEDONOU", vicaires: ["R.P. Dieudonné KPODZO", "R.P. Esaïe Pacôme AVULETEY"] },
    { id: "ste-rita-zossime", nom: "Paroisse Sainte Rita / Zossimé", cure: "R.P. Philippe Jacques GAMISSO", vicaires: ["R.P. Marcel ASINYO"] },
    { id: "st-joseph-akato", nom: "Paroisse Saint Joseph / Akato (MCCJ)", cure: "R.P. Augustin SOEDJEDE", vicaires: ["R.P. Abraham AGNIMAKA"] },
    { id: "christ-ressuscite-sagbado", nom: "Paroisse Christ Ressuscité / Sagbado-Logoté (OFM)", cure: "R.P. Victor ATSOUTSE", vicaires: ["R.P. Tiburce AGBOHOUTO"] },
    { id: "qp-st-esprit-balissime", nom: "Quasi-paroisse Saint Esprit / Balissimé", cure: "R.P. Jean AMEGNEKOU", vicaires: ["R.P. Hyacinthe ADOUKOE"], type: "quasi-paroisse" },
    { id: "qp-st-michel-kleme", nom: "Quasi-paroisse Saint Michel Archange / Klémé Agokpanou", cure: "R.P. Dominique ASSIGNON", vicaires: ["R.P. Daniel KEKESSI"], type: "quasi-paroisse" },
    { id: "qp-virgo-potens-logogome", nom: "Quasi-paroisse Virgo Potens / Logogomé", cure: "R.P. Florentin TOKOU", vicaires: ["R.P. Pacôme DEMOU"], type: "quasi-paroisse" },
    { id: "qp-nd-rosaire-agotime", nom: "Quasi-paroisse Notre Dame du Rosaire / Agotimé", cure: "R.P. Marie-Athanase ATTIGNON", vicaires: ["R.P. Arsène AFANTCHAO"], type: "quasi-paroisse" },
    { id: "qp-st-daniel-comboni-avedji", nom: "Quasi-paroisse Saint Daniel Comboni / Avédji-Anyigbé-Soviépé (MCCJ)", cure: "R.P. Saturnin POGNON", type: "quasi-paroisse" },
  ]},
  { id: "lome-ouest-4", nom: "IX. Doyenné de Lomé-Ouest 4 (Sanguéra)", paroisses: [
    { id: "ste-croix-sanguera", nom: "Paroisse Sainte Croix / Sanguéra", cure: "R.P. Justin AGBANOUVI", vicaires: ["R.P. Jules GNININGAN", "R.P. Jean-Baptiste KITCHO", "R.P. Gilbert VONDOAME"] },
    { id: "nd-guadalupe-sanyrame", nom: "Paroisse Notre Dame de Guadalupe / Sanyramé", cure: "R.P. Charles KPOGLI", vicaires: ["R.P. Philippe MAWUENAM"] },
    { id: "st-francois-assise-madzikpeto", nom: "Paroisse Saint François d'Assise / Madzikpéto", cure: "R.P. Raymond GADESSE", vicaires: ["R.P. Augustin DOSSEH"] },
    { id: "ste-therese-zopomahe", nom: "Paroisse Ste Thérèse / Zopomahé", cure: "R.P. Joseph NOUVE", vicaires: ["R.P. Emmanuel DZREKE"] },
    { id: "st-antoine-assikor", nom: "Paroisse Saint Antoine de Padoue / Assikor", cure: "R.P. Jean Evans KPANKOU", vicaires: ["R.P. Abraham ZIMAGLI"] },
    { id: "sacre-coeur-kleme", nom: "Paroisse Sacré-Cœur de Jésus / Klémé", cure: "R.P. Raoul AMEGAN-AHO", vicaires: ["R.P. Dennis Norbert HOSU"] },
    { id: "nd-paix-athieme", nom: "Paroisse Notre Dame de la Paix / Athiémé (Assomptionnistes)", cure: "R.P. Lucas SEZOUHLON", vicaires: ["R.P. Yves ATIDEPE", "Fr. Dominic NBAEZE", "Fr. Noël TOMFEI"] },
    { id: "ste-famille-dangbesito", nom: "Paroisse Sainte Famille de Nazareth / Dangbésito", cure: "R.P. Aubin BINEY", vicaires: ["R.P. Parfait AWESSO"] },
    { id: "nd-mont-carmel-gbomame", nom: "Paroisse Notre Dame du Mont Carmel / Gbomamé", cure: "R.P. Patrice SOSSOU", vicaires: ["R.P. Arnaud GUIDIGA"] },
    { id: "qp-ste-therese-avila-kognito", nom: "Quasi-paroisse Sainte Thérèse d'Avila / Kognito (Carmes)", cure: "R.P. Victor ADZOGUIDI", vicaires: ["R.P. François Xavier ABRIL AGOST", "Abbé Benjamin OUEDRAOGO"], type: "quasi-paroisse" },
    { id: "qp-nd-esperance-afiadenyigban", nom: "Quasi-paroisse Notre Dame de l'Espérance / Afiadényigban (Franciscains)", cure: "R.P. Robert KPOMADA", vicaires: ["R.P. Anselme Roland ADZAKLUI"], type: "quasi-paroisse" },
  ]},
  { id: "nord-est-1", nom: "X. Doyenné du Nord-Est 1 (Tsévié)", doyen: "R.P. Isidore SASSOU", paroisses: [
    { id: "st-jean-apotre-tsevie", nom: "Paroisse Saint Jean Apôtre / Tsévié", cure: "R.P. Simplice MENSAH", vicaires: ["R.P. Louis Jean-Paul BOLY", "R.P. Alfred GAGLO", "R.P. Victor-Paulin SOGLO", "R.P. Pascal DJADOU"] },
    { id: "st-joseph-gbatope", nom: "Paroisse Saint Joseph / Gbatopé", cure: "R.P. Rodrigue AMEGNIGNON", vicaires: ["R.P. Roméo AYENA", "Abbé Firmin AGBLEKEY"] },
    { id: "nd-douleurs-kpalideve", nom: "Paroisse Notre Dame des Douleurs / Kpali-Dévé", cure: "R.P. Robert AKUETE-DOE", vicaires: ["R.P. Jules ADJASSOU"] },
    { id: "ste-elisabeth-bolumodzi", nom: "Paroisse Sainte Élisabeth de Hongrie / Bolumodzi", cure: "R.P. Denis WILSON", vicaires: ["R.P. Felix DANSOMO", "Abbé Gaston TILETI-KALAO"] },
    { id: "christ-roi-adetikope", nom: "Paroisse Christ-Roi / Adétikopé", cure: "R.P. Isidore SASSOU (Curé Doyen)", vicaires: ["R.P. Georges GABA", "R.P. Thibault Marie NYONATOR", "R.P. Abel WAMPA"] },
    { id: "st-michel-davie", nom: "Paroisse Saint Michel Archange / Davié (Eudistes)", cure: "R.P. Marcus SABA", vicaires: ["R.P. Hervé OUATTARA", "R.P. Anselme AFOUTOU"] },
    { id: "st-esprit-atitoe-deme", nom: "Paroisse Saint Esprit / Atitoé-Démé", cure: "R.P. David GBLAGODO", vicaires: ["R.P. Prosper BONOU", "R.P. Patrick EGOU", "R.P. Basile GBEMOU"] },
    { id: "sacre-coeur-adangbe", nom: "Paroisse Sacré-Cœur / Adangbé", cure: "R.P. Sylvain HENE" },
    { id: "qp-christ-roi-dalave", nom: "Quasi-paroisse Christ-Roi / Dalavé", cure: "R.P. Richard Benedictus MAWUSSI", vicaires: ["Abbé Gérard LAKOUSSAN"], type: "quasi-paroisse" },
    { id: "qp-ste-therese-avila-gati", nom: "Quasi-paroisse Sainte Thérèse d'Avila / Gati", cure: "R.P. Toussaint ADUAYI-AKUE", vicaires: ["Abbé René Alexandre ASSOGBA"], type: "quasi-paroisse" },
    { id: "cc-st-esprit-anyave", nom: "Communauté Chrétienne Saint Esprit / Anyavé", cure: "R.P. Abel WAMPA", type: "communaute" },
    { id: "cc-marie-reine-anges-deme", nom: "Communauté Chrétienne Marie Reine des Anges / Démé", cure: "R.P. Basile GBEMOU", type: "communaute" },
  ]},
  { id: "nord-est-2", nom: "XI. Doyenné du Nord-Est 2 (Agbélouvé)", doyen: "R.P. Marc PENOUKOU", paroisses: [
    { id: "ste-famille-agbelouve", nom: "Paroisse Sainte Famille / Agbélouvé", cure: "R.P. Marc PENOUKOU (Curé Doyen)", vicaires: ["R.P. Eric BADABADI", "R.P. Hyacinthe SEGBE"] },
    { id: "st-antoine-gape-centre", nom: "Paroisse Saint Antoine de Padoue / Gapé-Centre", cure: "R.P. Yves ASSIMADI", vicaires: ["R.P. Sanctus DEGBE", "R.P. Jean Luc GAKPE"] },
    { id: "marie-reine-akpakpedome", nom: "Paroisse Marie Reine / Gapé-Akpakpédomé", cure: "R.P. Antoine MATREVI", vicaires: ["R.P. Olivier PADONOU"] },
    { id: "nd-guadalupe-atsanve", nom: "Paroisse Notre Dame de Guadalupe / Gapé-Atsanvé", cure: "R.P. William RYAN", vicaires: ["R.P. Jonathan Marcel TOGBE"] },
    { id: "st-raphael-game-seva", nom: "Paroisse Saint Raphaël / Game Seva", cure: "R.P. Alexis ESSENA", vicaires: ["Abbé Benoît-Joseph AMEZIAN"] },
    { id: "qp-sts-pierre-paul-agbodzekpo", nom: "Quasi-paroisse Saints Pierre et Paul / Agbodzékpo", cure: "R.P. Samuel ATTIVI", vicaires: ["R.P. Casimir AKPAKLI"], type: "quasi-paroisse" },
    { id: "qp-nd-assomption-gamelili", nom: "Quasi-paroisse Notre Dame de l'Assomption / Gamélili", cure: "R.P. Jean Jacques TOUDEKA", type: "quasi-paroisse" },
    { id: "qp-st-juan-diego-klokpoe", nom: "Quasi-paroisse Saint Juan Diego / Klokpoé", cure: "R.P. Adelphe Jules HOUNKPATI", vicaires: ["R.P. Rodrigue-Philippe HAVON"], type: "quasi-paroisse" },
  ]},
  { id: "nord-est-3", nom: "XII. Doyenné du Nord-Est 3 (Abobo)", doyen: "R.P. Jean-Noël AKPABIE", paroisses: [
    { id: "sacre-coeur-abobo", nom: "Paroisse Sacré-Cœur / Abobo", cure: "R.P. Joseph TOSSOUVI, Administrateur", vicaires: ["R.P. Julien SASSOU"] },
    { id: "st-joseph-kpome", nom: "Paroisse Saint Joseph / Kpomé-Akadzamé", cure: "R.P. Jean-Noël AKPABIE (Curé Doyen)", vicaires: ["R.P. Pierre DJALIKPO MAMA"] },
    { id: "nd-douleurs-kpogame", nom: "Paroisse Notre Dame des Douleurs / Kpogamé-Apéyéyémé", cure: "R.P. Jérémie KAVEGE", vicaires: ["R.P. Francis Apollinaire ZONYRAH"] },
    { id: "st-esprit-djagble", nom: "Paroisse Saint Esprit / Djagblé", cure: "R.P. Jules KANGNI DOSSOU", vicaires: ["R.P. Yves Martin TEN"] },
    { id: "st-joseph-gbamakope", nom: "Paroisse Saint Joseph / Gbamakopé", cure: "R.P. Fabrice KATEGNA", vicaires: ["R.P. Gabriel AFANDINA"] },
    { id: "nd-perpetuel-secours-zegle", nom: "Paroisse Notre Dame du Perpétuel Secours / Zégle Yéyé", cure: "R.P. Martial MASSADA", vicaires: ["R.P. Marcellino KUEGAH"] },
    { id: "immaculee-aveta", nom: "Paroisse Immaculée Conception / Aveta", cure: "R.P. Charles KODOWOU", vicaires: ["R.P. Emmanuel LEKPOR"] },
    { id: "sts-martyrs-uganda-have-dume", nom: "Paroisse Saints Martyrs de l'Uganda / Have-Dumé", cure: "R.P. Gilles HOUESSOU", vicaires: ["R.P. Pacôme GUIDI"] },
    { id: "ste-therese-aveta-lowoe", nom: "Paroisse Ste Thérèse / Aveta-Lowoé", cure: "R.P. Vincent ALONYO", vicaires: ["R.P. Matthieu SODJINOU"] },
    { id: "qp-nd-rosaire-klobateme", nom: "Quasi-paroisse Notre Dame du Rosaire / Klobatémé", cure: "R.P. Olivier Valère AJAVON", vicaires: ["R.P. Aimé Michel ATRAMAH"], type: "quasi-paroisse" },
    { id: "qp-st-christophe-abolave", nom: "Quasi-paroisse Saint Christophe / Abolavé", cure: "R.P. Paul Herbert NOMANYO", vicaires: ["R.P. Germain AGBEMADJI"], type: "quasi-paroisse" },
  ]},
  { id: "nord-ouest", nom: "XIII. Doyenné du Nord-Ouest (Assahoun)", paroisses: [
    { id: "nd-assomption-assahoun", nom: "Paroisse Notre Dame de l'Assomption / Assahoun", cure: "R.P. Marie-François KANGNI", vicaires: ["R.P. Frédéric AKE"] },
    { id: "sts-pierre-paul-noepe", nom: "Paroisse Saints Pierre et Paul / Noépé", cure: "R.P. Narcisse SIKPAH", vicaires: ["R.P. Gaëtan GOUMEGOU", "R.P. Prosper LOKPO"] },
    { id: "sacre-coeur-keve", nom: "Paroisse Sacré-Cœur / Kévé", cure: "R.P. Jean-Pierre SADE", vicaires: ["R.P. Pascal FOLLY-NOTSRON"] },
    { id: "nd-misericorde-anyron", nom: "Paroisse Notre Dame de la Miséricorde / Anyron", cure: "R.P. Vivien DAKLOUMEGAN", vicaires: ["R.P. Noël SOKEGBE"] },
    { id: "st-boniface-kovie", nom: "Paroisse Saint Boniface / Kovié", cure: "R.P. Joseph DZOKPEY", vicaires: ["R.P. Gérard AFOLEHO"] },
    { id: "st-michel-mission-tove", nom: "Paroisse Saint Michel Archange / Mission Tové", cure: "R.P. Michel KPEGLO", vicaires: ["Abbé Gilbert AGBESSENOU"] },
    { id: "st-joseph-kovie-sevexo", nom: "Paroisse Saint Joseph / Kovié-Sévéxo-Dzémékè", cure: "R.P. Kizito SOWOU", vicaires: ["R.P. Cyrille KOUASSI"] },
    { id: "st-jude-thaddee-badja", nom: "Paroisse Saint Jude Thaddée / Badja", cure: "R.P. Jean-Claude AKPATA", vicaires: ["R.P. François-Xavier AGBOSSOU"] },
    { id: "immaculee-zogbepime", nom: "Paroisse Immaculée Conception / Zogbépimé", cure: "R.P. Julien NOMANYO" },
    { id: "qp-st-augustin-atti-atovou", nom: "Quasi-paroisse Saint Augustin / Atti-Atovou", cure: "R.P. Julien DEGBOE", type: "quasi-paroisse" },
    { id: "qp-st-esprit-tovegan", nom: "Quasi-paroisse Saint Esprit / Tovégan", cure: "R.P. Daniel WEMEGAN", type: "quasi-paroisse" },
    { id: "qp-st-michel-koudassi", nom: "Quasi-paroisse Saint Michel Archange / Koudassi", cure: "R.P. Thibaut EDOH", type: "quasi-paroisse" },
    { id: "qp-christ-roi-apessito", nom: "Quasi-paroisse Christ-Roi / Apessito", cure: "R.P. Jean-François DJONDO", type: "quasi-paroisse" },
    { id: "qp-ste-therese-akepe", nom: "Quasi-paroisse Sainte Thérèse / Akepé", cure: "R.P. Thierry DAYOU", type: "quasi-paroisse" },
    { id: "cc-st-jean-baptiste-tedo", nom: "Communauté Chrétienne Saint Jean-Baptiste / Tedo-Ananissimé", cure: "R.P. Joseph DZOKPEY", type: "communaute" },
  ]},
];

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  try {
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );

    let dCount = 0, pCount = 0, cCount = 0;

    for (let i = 0; i < DOYENNES.length; i++) {
      const d = DOYENNES[i];
      const { data: dRow, error: dErr } = await supabase
        .from("doyennes")
        .upsert({ slug: d.id, name: d.nom, description: d.description ?? null, display_order: i + 1 }, { onConflict: "slug" })
        .select("id")
        .single();
      if (dErr) throw dErr;
      dCount++;

      for (const p of d.paroisses) {
        const { data: pRow, error: pErr } = await supabase
          .from("paroisses")
          .upsert({
            slug: p.id, name: p.nom, type: p.type ?? "paroisse",
            doyenne_id: dRow.id, patron: p.patron ?? null, address: p.adresse ?? null,
            status: "published",
          }, { onConflict: "slug" })
          .select("id")
          .single();
        if (pErr) throw pErr;
        pCount++;

        // Reset clergy
        await supabase.from("paroisse_clergy").delete().eq("paroisse_id", pRow.id);
        const clergy = [
          { paroisse_id: pRow.id, full_name: p.cure, role: "cure", display_order: 0 },
          ...(p.vicaires ?? []).map((v, idx) => ({ paroisse_id: pRow.id, full_name: v, role: "vicaire", display_order: idx + 1 })),
        ];
        const { error: cErr } = await supabase.from("paroisse_clergy").insert(clergy);
        if (cErr) throw cErr;
        cCount += clergy.length;
      }
    }

    return new Response(JSON.stringify({ ok: true, doyennes: dCount, paroisses: pCount, clergy: cCount }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error(e);
    return new Response(JSON.stringify({ error: String(e?.message ?? e) }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
