import { useState } from "react";
import { Search, MapPin, Clock, Church } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";

interface Paroisse {
  name: string;
  doyenne: string;
}

const doyennes: Record<string, Paroisse[]> = {
  "Lomé-Centre": [
    { name: "Cathédrale Sacré-Cœur de Jésus", doyenne: "Lomé-Centre" },
    { name: "Amoutivé — Saint Augustin", doyenne: "Lomé-Centre" },
    { name: "Bassadji — Saint Pierre Apôtre", doyenne: "Lomé-Centre" },
    { name: "Nyékonakpoè — Immaculée Conception", doyenne: "Lomé-Centre" },
    { name: "Hanoukopé — Saint Antoine de Padoue", doyenne: "Lomé-Centre" },
    { name: "Kodjoviakopé — Christ Roi", doyenne: "Lomé-Centre" },
  ],
  "Lomé-Nord": [
    { name: "Hedzranawoé — Cristo Risorto", doyenne: "Lomé-Nord" },
    { name: "Hedzranawoé — Notre Dame du Liban", doyenne: "Lomé-Nord" },
    { name: "Hedzranawoé-Djia — Saint Jean Baptiste", doyenne: "Lomé-Nord" },
    { name: "Attiégou — Sainte Famille", doyenne: "Lomé-Nord" },
    { name: "Attiégou II — Notre Dame de la Miséricorde", doyenne: "Lomé-Nord" },
    { name: "Kélékougan-Kégué — Sainte Thérèse de l'Enfant Jésus", doyenne: "Lomé-Nord" },
    { name: "Djagblé — Saint Esprit", doyenne: "Lomé-Nord" },
    { name: "Casablanca — Saint Michel Archange", doyenne: "Lomé-Nord" },
    { name: "Tokoin Ouest — Saints Martyrs de l'Uganda", doyenne: "Lomé-Nord" },
    { name: "Tokoin Novissi — Notre Dame de la Paix", doyenne: "Lomé-Nord" },
    { name: "Tokoin Est — Sacré-Cœur Junior", doyenne: "Lomé-Nord" },
    { name: "Tokoin Nutifafa — Saint Jean Apôtre (Universitaire)", doyenne: "Lomé-Nord" },
    { name: "Tokoin Wuiti — Sainte Rita", doyenne: "Lomé-Nord" },
    { name: "Tokoin Doumassessé — Saint Kisito", doyenne: "Lomé-Nord" },
  ],
  "Lomé-Est": [
    { name: "Gbényédzi — Maria Auxiliadora", doyenne: "Lomé-Est" },
    { name: "Bè-Apéyémé — Marie Reine du Monde", doyenne: "Lomé-Est" },
    { name: "Anfamé — Saint Dominique Savio", doyenne: "Lomé-Est" },
    { name: "Baguida — Sainte Lucie", doyenne: "Lomé-Est" },
    { name: "Adakpamé — Saint Antoine de Padoue", doyenne: "Lomé-Est" },
    { name: "Kagomé — Saints Pierre et Paul", doyenne: "Lomé-Est" },
    { name: "Bè-Kpota — Sainte Maria Goretti", doyenne: "Lomé-Est" },
    { name: "Adamavo — Sainte Thérèse de l'Enfant Jésus", doyenne: "Lomé-Est" },
    { name: "Avépozo — Saint Joseph", doyenne: "Lomé-Est" },
    { name: "Bè-Adidomé — Notre-Dame de Lourdes", doyenne: "Lomé-Est" },
  ],
  "Lomé-Ouest": [
    { name: "Agoényivé — Marie Théotokos", doyenne: "Lomé-Ouest" },
    { name: "Agoè-Assiyéyé — Jésus Bon Pasteur", doyenne: "Lomé-Ouest" },
    { name: "Kové — Sainte Madeleine de Canossa", doyenne: "Lomé-Ouest" },
    { name: "Logopé — Saint Ignace de Loyola", doyenne: "Lomé-Ouest" },
    { name: "Agbalépédogan — Notre Dame sous la Croix", doyenne: "Lomé-Ouest" },
    { name: "Totsi — Saint Esprit", doyenne: "Lomé-Ouest" },
    { name: "Aflao Avénou — Saint Paul", doyenne: "Lomé-Ouest" },
    { name: "Klikamé — Notre Dame de la Rédemption", doyenne: "Lomé-Ouest" },
    { name: "Adidogomé — Marie Mère du Rédempteur", doyenne: "Lomé-Ouest" },
    { name: "Yokoè — Saint Jean Baptiste", doyenne: "Lomé-Ouest" },
    { name: "Amadahomé — Jésus Miséricordieux", doyenne: "Lomé-Ouest" },
    { name: "Apédokoè — Sancta Maria Regina Pacis", doyenne: "Lomé-Ouest" },
    { name: "Avédzi — Notre Dame de Fatima", doyenne: "Lomé-Ouest" },
    { name: "Téléssou — Cœur Immaculé de Marie", doyenne: "Lomé-Ouest" },
    { name: "Sogbossito — Sainte Joséphine Bakhita", doyenne: "Lomé-Ouest" },
    { name: "Vakpossito — Marie Reine des Apôtres", doyenne: "Lomé-Ouest" },
    { name: "Sanguéra — Sainte Croix", doyenne: "Lomé-Ouest" },
    { name: "Adétikopé — Christ Roi", doyenne: "Lomé-Ouest" },
  ],
  "Nord-Est": [
    { name: "Tsévié — Saint Jean Apôtre", doyenne: "Nord-Est" },
    { name: "Tsévié Kpali-Dévé — Notre Dame des Douleurs", doyenne: "Nord-Est" },
    { name: "Bolumodzi — Sainte Élisabeth de Hongrie", doyenne: "Nord-Est" },
    { name: "Gbatopé — Saint Joseph", doyenne: "Nord-Est" },
    { name: "Abobo — Sacré-Cœur", doyenne: "Nord-Est" },
    { name: "Kpomé-Akadjamé — Saint Joseph", doyenne: "Nord-Est" },
    { name: "Kpogamé-Apéyéyémé — Notre Dame des Douleurs", doyenne: "Nord-Est" },
    { name: "Agbélouvé — Sainte Famille", doyenne: "Nord-Est" },
    { name: "Gapé-Centre — Saint Antoine de Padoue", doyenne: "Nord-Est" },
    { name: "Gapé-Akpakpèdomé — Marie Reine", doyenne: "Nord-Est" },
    { name: "Gapé-Atsavé — Notre Dame de Guadeloupe", doyenne: "Nord-Est" },
  ],
  "Nord-Ouest": [
    { name: "Assahoun — Notre Dame de l'Assomption", doyenne: "Nord-Ouest" },
    { name: "Anyron — Notre Dame de la Miséricorde", doyenne: "Nord-Ouest" },
    { name: "Noépé — Saints Pierre et Paul", doyenne: "Nord-Ouest" },
    { name: "Kévé — Sacré-Cœur de Jésus", doyenne: "Nord-Ouest" },
    { name: "Kovié — Saint Boniface", doyenne: "Nord-Ouest" },
  ],
};

const ParoissesPage = () => {
  const [search, setSearch] = useState("");
  const [activeDoyenne, setActiveDoyenne] = useState<string | null>(null);

  const allParoisses = Object.values(doyennes).flat();
  const filtered = search.trim()
    ? allParoisses.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.doyenne.toLowerCase().includes(search.toLowerCase())
      )
    : activeDoyenne
    ? doyennes[activeDoyenne] || []
    : allParoisses;

  const doyenneNames = Object.keys(doyennes);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      {/* Hero */}
      <section className="bg-navy-dark pt-20 pb-12 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 mb-4 px-3 py-1.5 rounded-full border border-gold-light/30 bg-gold/10">
            <Church className="w-3.5 h-3.5 text-gold-light" />
            <span className="text-gold-light text-xs font-semibold tracking-wider uppercase">
              {allParoisses.length} paroisses
            </span>
          </div>
          <h1 className="text-2xl md:text-4xl font-serif font-bold text-primary-foreground mb-3">
            Paroisses de l'<span className="gold-text">Archidiocèse de Lomé</span>
          </h1>
          <p className="text-primary-foreground/50 text-sm max-w-xl mx-auto mb-8">
            Trouvez votre paroisse par nom ou par doyenné
          </p>

          {/* Search */}
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Rechercher une paroisse…"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setActiveDoyenne(null); }}
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-card border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/40"
            />
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="px-4 py-6 border-b border-border">
        <div className="max-w-5xl mx-auto flex flex-wrap gap-2 justify-center">
          <button
            onClick={() => { setActiveDoyenne(null); setSearch(""); }}
            className={`px-4 py-2 rounded-full text-xs font-medium transition-colors ${
              !activeDoyenne && !search ? "gold-gradient text-navy-dark" : "bg-muted text-muted-foreground hover:bg-gold/10"
            }`}
          >
            Tous
          </button>
          {doyenneNames.map((d) => (
            <button
              key={d}
              onClick={() => { setActiveDoyenne(d); setSearch(""); }}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-colors ${
                activeDoyenne === d ? "gold-gradient text-navy-dark" : "bg-muted text-muted-foreground hover:bg-gold/10"
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </section>

      {/* List */}
      <section className="py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <p className="text-muted-foreground text-sm mb-6">
            {filtered.length} paroisse{filtered.length > 1 ? "s" : ""} trouvée{filtered.length > 1 ? "s" : ""}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((p, i) => (
              <div
                key={i}
                className="p-5 rounded-xl bg-card border border-border card-hover"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg gold-gradient flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Church className="w-5 h-5 text-navy-dark" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-serif font-semibold text-foreground text-sm leading-snug mb-1">
                      {p.name}
                    </h3>
                    <div className="flex items-center gap-1 text-muted-foreground text-xs mb-2">
                      <MapPin className="w-3 h-3" />
                      <span>Doyenné de {p.doyenne}</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground text-xs">
                      <Clock className="w-3 h-3" />
                      <span>Dim. 7h, 9h30, 18h</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Back */}
      <section className="py-8 px-4 text-center">
        <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground text-sm hover:text-foreground transition-colors">
          ← Retour à l'accueil
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-navy-dark text-primary-foreground py-8 px-4">
        <div className="max-w-6xl mx-auto text-center space-y-2">
          <p className="text-primary-foreground/60 text-sm">Site officiel de l'Archidiocèse de Lomé</p>
          <p className="text-primary-foreground/40 text-xs">
            © 2026 Archidiocèse de Lomé — Conçu avec soin par{" "}
            <span className="gold-text font-semibold">WEBGENY</span>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default ParoissesPage;
