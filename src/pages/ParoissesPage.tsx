import { useMemo, useState } from "react";
import { Search, MapPin, Clock, Church, Phone, Mail, Globe, Facebook, MessageCircle, X, ChevronRight, User } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

type Paroisse = {
  id: string;
  name: string;
  doyenne: string;
  cure?: string;
  vicaires?: string[];
  adresse?: string;
  telephone?: string;
  email?: string;
  site?: string;
  facebook?: string;
  whatsapp?: string;
  mapsQuery?: string;
  messes?: { jour: string; heures: string[] }[];
};

const slug = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const defaultMesses = [
  { jour: "Dimanche", heures: ["07h00", "09h30", "18h00"] },
  { jour: "Lundi – Samedi", heures: ["06h30"] },
];

const rawDoyennes: Record<string, { name: string }[]> = {
  "Lomé-Centre": [
    { name: "Cathédrale Sacré-Cœur de Jésus" },
    { name: "Amoutivé — Saint Augustin" },
    { name: "Bassadji — Saint Pierre Apôtre" },
    { name: "Nyékonakpoè — Immaculée Conception" },
    { name: "Hanoukopé — Saint Antoine de Padoue" },
    { name: "Kodjoviakopé — Christ Roi" },
  ],
  "Lomé-Nord": [
    { name: "Hedzranawoé — Cristo Risorto" },
    { name: "Hedzranawoé — Notre Dame du Liban" },
    { name: "Hedzranawoé-Djia — Saint Jean Baptiste" },
    { name: "Attiégou — Sainte Famille" },
    { name: "Attiégou II — Notre Dame de la Miséricorde" },
    { name: "Kélékougan-Kégué — Sainte Thérèse de l'Enfant Jésus" },
    { name: "Djagblé — Saint Esprit" },
    { name: "Casablanca — Saint Michel Archange" },
    { name: "Tokoin Ouest — Saints Martyrs de l'Uganda" },
    { name: "Tokoin Novissi — Notre Dame de la Paix" },
    { name: "Tokoin Est — Sacré-Cœur Junior" },
    { name: "Tokoin Nutifafa — Saint Jean Apôtre (Universitaire)" },
    { name: "Tokoin Wuiti — Sainte Rita" },
    { name: "Tokoin Doumassessé — Saint Kisito" },
  ],
  "Lomé-Est": [
    { name: "Gbényédzi — Maria Auxiliadora" },
    { name: "Bè-Apéyémé — Marie Reine du Monde" },
    { name: "Anfamé — Saint Dominique Savio" },
    { name: "Baguida — Sainte Lucie" },
    { name: "Adakpamé — Saint Antoine de Padoue" },
    { name: "Kagomé — Saints Pierre et Paul" },
    { name: "Bè-Kpota — Sainte Maria Goretti" },
    { name: "Adamavo — Sainte Thérèse de l'Enfant Jésus" },
    { name: "Avépozo — Saint Joseph" },
    { name: "Bè-Adidomé — Notre-Dame de Lourdes" },
  ],
  "Lomé-Ouest": [
    { name: "Agoényivé — Marie Théotokos" },
    { name: "Agoè-Assiyéyé — Jésus Bon Pasteur" },
    { name: "Kové — Sainte Madeleine de Canossa" },
    { name: "Logopé — Saint Ignace de Loyola" },
    { name: "Agbalépédogan — Notre Dame sous la Croix" },
    { name: "Totsi — Saint Esprit" },
    { name: "Aflao Avénou — Saint Paul" },
    { name: "Klikamé — Notre Dame de la Rédemption" },
    { name: "Adidogomé — Marie Mère du Rédempteur" },
    { name: "Yokoè — Saint Jean Baptiste" },
    { name: "Amadahomé — Jésus Miséricordieux" },
    { name: "Apédokoè — Sancta Maria Regina Pacis" },
    { name: "Avédzi — Notre Dame de Fatima" },
    { name: "Téléssou — Cœur Immaculé de Marie" },
    { name: "Sogbossito — Sainte Joséphine Bakhita" },
    { name: "Vakpossito — Marie Reine des Apôtres" },
    { name: "Sanguéra — Sainte Croix" },
    { name: "Adétikopé — Christ Roi" },
  ],
  "Nord-Est": [
    { name: "Tsévié — Saint Jean Apôtre" },
    { name: "Tsévié Kpali-Dévé — Notre Dame des Douleurs" },
    { name: "Bolumodzi — Sainte Élisabeth de Hongrie" },
    { name: "Gbatopé — Saint Joseph" },
    { name: "Abobo — Sacré-Cœur" },
    { name: "Kpomé-Akadjamé — Saint Joseph" },
    { name: "Kpogamé-Apéyéyémé — Notre Dame des Douleurs" },
    { name: "Agbélouvé — Sainte Famille" },
    { name: "Gapé-Centre — Saint Antoine de Padoue" },
    { name: "Gapé-Akpakpèdomé — Marie Reine" },
    { name: "Gapé-Atsavé — Notre Dame de Guadeloupe" },
  ],
  "Nord-Ouest": [
    { name: "Assahoun — Notre Dame de l'Assomption" },
    { name: "Anyron — Notre Dame de la Miséricorde" },
    { name: "Noépé — Saints Pierre et Paul" },
    { name: "Kévé — Sacré-Cœur de Jésus" },
    { name: "Kovié — Saint Boniface" },
  ],
};

const allParoisses: Paroisse[] = Object.entries(rawDoyennes).flatMap(([doyenne, list]) =>
  list.map((p) => ({
    id: slug(p.name),
    name: p.name,
    doyenne,
    cure: "À préciser",
    vicaires: ["À préciser"],
    adresse: `${p.name}, Archidiocèse de Lomé`,
    mapsQuery: `${p.name} Lomé Togo`,
    messes: defaultMesses,
  }))
);

const ParoissesPage = () => {
  const [search, setSearch] = useState("");
  const [activeDoyenne, setActiveDoyenne] = useState<string | null>(null);
  const [selected, setSelected] = useState<Paroisse | null>(null);

  const filtered = useMemo(() => {
    let list = allParoisses;
    if (activeDoyenne) list = list.filter((p) => p.doyenne === activeDoyenne);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.doyenne.toLowerCase().includes(q));
    }
    return list;
  }, [search, activeDoyenne]);

  const doyenneNames = Object.keys(rawDoyennes);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="bg-navy-dark pt-24 md:pt-28 pb-12 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 mb-4 px-3 py-1.5 rounded-full border border-gold-light/30 bg-gold/10">
            <Church className="w-3.5 h-3.5 text-gold-light" />
            <span className="text-gold-light text-xs font-semibold tracking-wider uppercase">
              {allParoisses.length} paroisses · {doyenneNames.length} doyennés
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-primary-foreground mb-3">
            Paroisses de l'<span className="gold-text">Archidiocèse de Lomé</span>
          </h1>
          <p className="text-primary-foreground/60 text-sm md:text-base max-w-xl mx-auto mb-8">
            Trouvez votre paroisse par nom, par doyenné, et accédez à sa fiche détaillée.
          </p>
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="search"
              placeholder="Rechercher une paroisse…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-card border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/40"
            />
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="px-4 py-6 border-b border-border bg-ivory">
        <div className="max-w-5xl mx-auto flex flex-wrap gap-2 justify-center">
          <button
            onClick={() => setActiveDoyenne(null)}
            className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-colors ${
              !activeDoyenne ? "gold-gradient text-navy-dark" : "bg-card border border-border text-muted-foreground hover:bg-gold/10"
            }`}
          >
            Tous les doyennés
          </button>
          {doyenneNames.map((d) => (
            <button
              key={d}
              onClick={() => setActiveDoyenne(d)}
              className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-colors ${
                activeDoyenne === d ? "gold-gradient text-navy-dark" : "bg-card border border-border text-muted-foreground hover:bg-gold/10"
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </section>

      {/* List */}
      <section className="py-12 md:py-16 px-4 bg-ivory">
        <div className="max-w-6xl mx-auto">
          <p className="text-muted-foreground text-sm mb-6">
            {filtered.length} paroisse{filtered.length > 1 ? "s" : ""} {activeDoyenne && `dans ${activeDoyenne}`}
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((p) => (
              <button
                key={p.id}
                onClick={() => setSelected(p)}
                className="text-left p-5 rounded-xl bg-card border border-border card-hover group"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg gold-gradient flex items-center justify-center flex-shrink-0">
                    <Church className="w-5 h-5 text-navy-dark" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-serif font-semibold text-foreground text-sm leading-snug mb-1.5 group-hover:text-gold-dark transition-colors">
                      {p.name}
                    </h3>
                    <div className="flex items-center gap-1 text-muted-foreground text-xs mb-1">
                      <MapPin className="w-3 h-3" /> Doyenné de {p.doyenne}
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground text-xs">
                      <Clock className="w-3 h-3" /> Dim. 7h · 9h30 · 18h
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-gold-dark transition-colors flex-shrink-0" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Detail dialog */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[60] flex items-end md:items-center justify-center p-0 md:p-4 animate-fade-in"
        >
          <div className="absolute inset-0 bg-navy-dark/70 backdrop-blur-sm" onClick={() => setSelected(null)} />
          <div className="relative bg-ivory w-full md:max-w-3xl max-h-[92vh] md:rounded-2xl overflow-hidden shadow-2xl flex flex-col">
            <div className="bg-navy-dark text-primary-foreground p-6 relative">
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors"
                aria-label="Fermer"
              >
                <X className="w-4 h-4" />
              </button>
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-gold-light mb-1">
                Doyenné de {selected.doyenne}
              </p>
              <h2 className="font-serif text-xl md:text-2xl font-bold pr-10">{selected.name}</h2>
            </div>

            <div className="overflow-y-auto p-6 space-y-6">
              {/* Clergé */}
              <section>
                <h3 className="font-serif text-base font-bold text-foreground mb-3">Clergé</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-card border border-border">
                    <div className="w-9 h-9 rounded-full bg-gold/10 flex items-center justify-center"><User className="w-4 h-4 text-gold-dark" /></div>
                    <div>
                      <p className="text-xs text-muted-foreground">Curé</p>
                      <p className="text-sm font-serif font-semibold text-foreground">{selected.cure}</p>
                    </div>
                  </div>
                  {selected.vicaires?.map((v, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-card border border-border">
                      <div className="w-9 h-9 rounded-full bg-gold/10 flex items-center justify-center"><User className="w-4 h-4 text-gold-dark" /></div>
                      <div>
                        <p className="text-xs text-muted-foreground">Vicaire</p>
                        <p className="text-sm font-serif font-semibold text-foreground">{v}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Messes */}
              <section>
                <h3 className="font-serif text-base font-bold text-foreground mb-3">Horaires des messes</h3>
                <div className="rounded-lg border border-border overflow-hidden">
                  {selected.messes?.map((m, i) => (
                    <div key={i} className="flex items-center justify-between gap-4 px-4 py-3 odd:bg-card even:bg-ivory border-b last:border-b-0 border-border">
                      <span className="text-sm font-medium text-foreground">{m.jour}</span>
                      <span className="text-sm text-gold-dark font-semibold tabular-nums">{m.heures.join(" · ")}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Contacts */}
              <section>
                <h3 className="font-serif text-base font-bold text-foreground mb-3">Contacts</h3>
                <ul className="space-y-2 text-sm">
                  {selected.adresse && <li className="flex items-start gap-2"><MapPin className="w-4 h-4 text-gold-dark mt-0.5 flex-shrink-0" /><span>{selected.adresse}</span></li>}
                  <li className="flex items-start gap-2"><Phone className="w-4 h-4 text-gold-dark mt-0.5 flex-shrink-0" /><span className="text-muted-foreground italic">à venir</span></li>
                  <li className="flex items-start gap-2"><Mail className="w-4 h-4 text-gold-dark mt-0.5 flex-shrink-0" /><span className="text-muted-foreground italic">à venir</span></li>
                </ul>

                <div className="flex items-center gap-2 mt-4">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-card border border-border text-muted-foreground" aria-label="Site web (à venir)"><Globe className="w-4 h-4" /></span>
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-card border border-border text-muted-foreground" aria-label="Facebook (à venir)"><Facebook className="w-4 h-4" /></span>
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-card border border-border text-muted-foreground" aria-label="WhatsApp (à venir)"><MessageCircle className="w-4 h-4" /></span>
                </div>
              </section>

              {/* Map */}
              {selected.mapsQuery && (
                <section>
                  <h3 className="font-serif text-base font-bold text-foreground mb-3">Localisation</h3>
                  <div className="rounded-lg overflow-hidden border border-border aspect-video bg-card">
                    <iframe
                      title={`Carte — ${selected.name}`}
                      src={`https://www.google.com/maps?q=${encodeURIComponent(selected.mapsQuery)}&output=embed`}
                      className="w-full h-full border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                </section>
              )}
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default ParoissesPage;
