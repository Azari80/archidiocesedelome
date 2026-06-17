import { useEffect, useMemo, useState } from "react";
import { Search, MapPin, Clock, Church, Phone, Mail, Globe, Facebook, MessageCircle, X, ChevronRight, User, Youtube, Instagram, Music2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import { useParoissesData, useParoisseDetail, type ParoisseRow } from "@/hooks/useParoisses";

const ParoissesPage = () => {
  const { paroisses, loading } = useParoissesData();

  const [search, setSearch] = useState("");
  const [activeDoyenne, setActiveDoyenne] = useState<string | null>(null);
  const [selected, setSelected] = useState<ParoisseRow | null>(null);
  const { clergy } = useParoisseDetail(selected?.id ?? null);

  useEffect(() => {
    if (selected) {
      console.log("Paroisse ouverte", {
        id: selected.id,
        name: selected.name,
        messes_semaine: selected.messes_semaine,
        messes_samedi: selected.messes_samedi,
        messes_dimanche: selected.messes_dimanche,
        adoration: selected.adoration,
        langues_messes: selected.langues_messes,
      });
    }
  }, [selected]);

  const hasValue = (value: string | null | undefined) => Boolean(value?.trim());
  const hasMassSchedule = Boolean(
    hasValue(selected?.messes_semaine) ||
      hasValue(selected?.messes_samedi) ||
      hasValue(selected?.messes_dimanche) ||
      hasValue(selected?.adoration) ||
      hasValue(selected?.langues_messes)
  );

  const filtered = useMemo(() => {
    let list = paroisses;
    if (activeDoyenne) list = list.filter((p) => p.doyenne_name === activeDoyenne);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.doyenne_name.toLowerCase().includes(q));
    }
    return list;
  }, [search, activeDoyenne, paroisses]);

  const doyenneNames = useMemo(() => Array.from(new Set(paroisses.map((p) => p.doyenne_name))), [paroisses]);

  const mapsQuery = selected
    ? selected.google_maps_url
      ? null
      : `${selected.name} ${selected.city ?? "Lomé"} Togo`
    : null;

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="Paroisses et doyennés — Archidiocèse de Lomé"
        description="Annuaire des paroisses et doyennés de l'Archidiocèse de Lomé : recherchez votre paroisse et accédez à sa fiche détaillée."
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Paroisses de l'Archidiocèse de Lomé",
          description:
            "Annuaire des paroisses et doyennés de l'Archidiocèse de Lomé.",
          url: "https://archidiocesedelome.tg/paroisses",
        }}
      />
      <Navbar />


      {/* Hero */}
      <section className="bg-navy-dark pt-32 md:pt-36 pb-12 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 mb-4 px-3 py-1.5 rounded-full border border-gold-light/30 bg-gold/10">
            <Church className="w-3.5 h-3.5 text-gold-light" />
            <span className="text-gold-light text-xs font-semibold tracking-wider uppercase">
              {paroisses.length} paroisses · {doyenneNames.length} doyennés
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
        <div className="max-w-[520px] mx-auto">
          <label htmlFor="doyenne-select" className="block text-xs font-semibold tracking-[0.18em] uppercase text-muted-foreground mb-2 text-center">
            Choisir un doyenné
          </label>
          <div className="relative">
            <select
              id="doyenne-select"
              value={activeDoyenne ?? ""}
              onChange={(e) => setActiveDoyenne(e.target.value || null)}
              className="w-full appearance-none pl-5 pr-12 py-3.5 rounded-xl bg-card border border-gold/30 text-foreground text-sm font-medium shadow-sm hover:border-gold/60 focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold transition-colors cursor-pointer"
            >
              <option value="">Tous les doyennés</option>
              {doyenneNames.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
            <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold-dark rotate-90 pointer-events-none" />
          </div>
        </div>
      </section>

      {/* List */}
      <section className="py-12 md:py-16 px-4 bg-ivory">
        <div className="max-w-6xl mx-auto">
          <p className="text-muted-foreground text-sm mb-6 text-center">
            {loading
              ? "Chargement…"
              : activeDoyenne
              ? `${filtered.length} paroisse${filtered.length > 1 ? "s" : ""} dans ce doyenné`
              : `${filtered.length} paroisses`}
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
                      <MapPin className="w-3 h-3" /> Doyenné de {p.doyenne_name}
                    </div>
                    {p.patron && (
                      <div className="flex items-center gap-1 text-muted-foreground text-xs">
                        <Clock className="w-3 h-3" /> {p.patron}
                      </div>
                    )}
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
                Doyenné de {selected.doyenne_name}
              </p>
              <h2 className="font-serif text-xl md:text-2xl font-bold pr-10">{selected.name}</h2>
            </div>

            <div className="overflow-y-auto p-6 space-y-6">
              {/* Clergé */}
              <section>
                <h3 className="font-serif text-base font-bold text-foreground mb-3">Clergé</h3>
                <div className="space-y-2">
                  {clergy.length === 0 ? (
                    <p className="text-sm text-muted-foreground italic">À venir</p>
                  ) : (
                    clergy.map((c) => (
                      <div key={c.id} className="flex items-center gap-3 p-3 rounded-lg bg-card border border-border">
                        <div className="w-9 h-9 rounded-full bg-gold/10 flex items-center justify-center"><User className="w-4 h-4 text-gold-dark" /></div>
                        <div>
                          <p className="text-xs text-muted-foreground capitalize">{c.role}</p>
                          <p className="text-sm font-serif font-semibold text-foreground">{c.full_name}</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </section>

              {/* Contacts */}
              {(selected.address || selected.phone || selected.email) && (
                <section>
                  <h3 className="font-serif text-base font-bold text-foreground mb-3">Contacts</h3>
                  <ul className="space-y-2 text-sm">
                    {selected.address && (
                      <li className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-gold-dark mt-0.5 flex-shrink-0" />
                        <span>{selected.address}</span>
                      </li>
                    )}
                    {selected.phone && (
                      <li className="flex items-start gap-2">
                        <Phone className="w-4 h-4 text-gold-dark mt-0.5 flex-shrink-0" />
                        <a href={`tel:${selected.phone}`} className="text-foreground hover:text-gold-dark">{selected.phone}</a>
                      </li>
                    )}
                    {selected.email && (
                      <li className="flex items-start gap-2">
                        <Mail className="w-4 h-4 text-gold-dark mt-0.5 flex-shrink-0" />
                        <a href={`mailto:${selected.email}`} className="text-foreground hover:text-gold-dark break-all">{selected.email}</a>
                      </li>
                    )}
                  </ul>
                </section>
              )}

              {/* Horaires des messes */}
              {hasMassSchedule && (
                <section>
                  <h3 className="font-serif text-base font-bold text-foreground mb-3">🕐 Horaires des messes</h3>
                  <div className="rounded-lg border border-border overflow-hidden">
                    {selected.messes_semaine && (
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4 px-4 py-3 odd:bg-card even:bg-ivory border-b last:border-b-0 border-border">
                        <span className="text-sm font-semibold text-foreground shrink-0">Semaine</span>
                        <span className="text-sm text-gold-dark sm:text-right">{selected.messes_semaine}</span>
                      </div>
                    )}
                    {selected.messes_samedi && (
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4 px-4 py-3 odd:bg-card even:bg-ivory border-b last:border-b-0 border-border">
                        <span className="text-sm font-semibold text-foreground shrink-0">Samedi</span>
                        <span className="text-sm text-gold-dark sm:text-right">{selected.messes_samedi}</span>
                      </div>
                    )}
                    {selected.messes_dimanche && (
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4 px-4 py-3 odd:bg-card even:bg-ivory border-b last:border-b-0 border-border">
                        <span className="text-sm font-semibold text-foreground shrink-0">Dimanche</span>
                        <span className="text-sm text-gold-dark sm:text-right">{selected.messes_dimanche}</span>
                      </div>
                    )}
                  </div>
                  {selected.langues_messes && (
                    <p className="text-xs text-muted-foreground mt-2">
                      <span className="font-semibold">Langues :</span> {selected.langues_messes}
                    </p>
                  )}
                </section>
              )}

              {/* Adoration / Confessions */}
              {selected.adoration && (
                <section>
                  <h3 className="font-serif text-base font-bold text-foreground mb-3">🙏 Adoration / Confessions</h3>
                  <p className="text-sm text-foreground">{selected.adoration}</p>
                </section>
              )}

              {/* Réseaux sociaux */}
              {(selected.facebook || selected.youtube || selected.tiktok || selected.instagram || selected.whatsapp || selected.site_web) && (
                <section>
                  <h3 className="font-serif text-base font-bold text-foreground mb-3">🌐 Réseaux sociaux</h3>
                  <div className="flex flex-wrap items-center gap-2">
                    {selected.site_web && (
                      <a href={selected.site_web} target="_blank" rel="noopener noreferrer" aria-label="Site web" className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-card border border-border text-gold-dark hover:bg-gold/10 transition-colors"><Globe className="w-4 h-4" /></a>
                    )}
                    {selected.facebook && (
                      <a href={selected.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-card border border-border text-gold-dark hover:bg-gold/10 transition-colors"><Facebook className="w-4 h-4" /></a>
                    )}
                    {selected.youtube && (
                      <a href={selected.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-card border border-border text-gold-dark hover:bg-gold/10 transition-colors"><Youtube className="w-4 h-4" /></a>
                    )}
                    {selected.instagram && (
                      <a href={selected.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-card border border-border text-gold-dark hover:bg-gold/10 transition-colors"><Instagram className="w-4 h-4" /></a>
                    )}
                    {selected.tiktok && (
                      <a href={selected.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-card border border-border text-gold-dark hover:bg-gold/10 transition-colors"><Music2 className="w-4 h-4" /></a>
                    )}
                    {selected.whatsapp && (
                      <a href={`https://wa.me/${selected.whatsapp.replace(/[^0-9]/g, "")}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-card border border-border text-gold-dark hover:bg-gold/10 transition-colors"><MessageCircle className="w-4 h-4" /></a>
                    )}
                  </div>
                </section>
              )}

              {/* Map */}
              {(selected.google_maps_url || mapsQuery) && (
                <section>
                  <h3 className="font-serif text-base font-bold text-foreground mb-3">Localisation</h3>
                  <div className="rounded-lg overflow-hidden border border-border aspect-video bg-card">
                    <iframe
                      title={`Carte — ${selected.name}`}
                      src={selected.google_maps_url ?? `https://www.google.com/maps?q=${encodeURIComponent(mapsQuery!)}&output=embed`}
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
