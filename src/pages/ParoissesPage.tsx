import { useDialogFocus } from "@/hooks/useDialogFocus";
import { aliases, publishedTeam } from "@/data/annuaire2026";
import { useEffect, useMemo, useState } from "react";
import { Search, MapPin, Clock, Church, Phone, Mail, Globe, Facebook, MessageCircle, X, ChevronRight, User, Youtube, Instagram, Music2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import { useParoissesData, useParoisseDetail } from "@/hooks/useParoisses";

import { Link, useNavigate, useParams } from "react-router-dom";

const normalize = (value: string) => value.toLowerCase().normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "").replace(/œ/g, "oe").replace(/[^a-z0-9]+/g, " ").trim();
const types: Record<string,string> = {
  paroisse: "Paroisse", "quasi-paroisse": "Quasi-paroisse", communaute: "Communauté",
};
const roles: Record<string,string> = {
  cure: "Curé", pretre: "Prêtre", vicaire: "Vicaire", diacre: "Diacre", religieux: "Religieux",
};

const ParoissesPage = () => {
  const { paroisses, doyennes, loading, error } = useParoissesData();

  const [search, setSearch] = useState("");
  const [activeDoyenne, setActiveDoyenne] = useState<string | null>(null);
  const [kind, setKind] = useState("");
  const { slug } = useParams();
  const navigate = useNavigate();
  const selected = paroisses.find(p => p.slug === slug) ?? paroisses.find(p => slug && p.slug === aliases[slug]);
  const { clergy: team, loading: loadingTeam } = useParoisseDetail(selected?.id ?? null);
  const clergy = publishedTeam(team);
  const dialog = useDialogFocus(Boolean(selected));
  const path = selected ? "/paroisses/" + encodeURIComponent(selected.slug) : "/paroisses";
  useEffect(() => {
    if (!selected) return;
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") navigate("/paroisses", { replace: true });
    };
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", escape);
    return () => {
      document.body.style.overflow = old;
      window.removeEventListener("keydown", escape);
    };
  }, [selected, navigate]);

  const hasValue = (value: string | null | undefined) => Boolean(value?.trim());
  const hasMassSchedule = Boolean(
    hasValue(selected?.messes_semaine) ||
      hasValue(selected?.messes_samedi) ||
      hasValue(selected?.messes_dimanche)
  );

  const filtered = useMemo(() => {
    let list = paroisses;
    if (activeDoyenne) list = list.filter((p) => p.doyenne_name === activeDoyenne);
    if (kind) list = list.filter(p => p.type === kind);
    if (search.trim()) {
      const q = normalize(search);
      list = list.filter((p) => normalize([p.name,p.doyenne_name,p.city,p.address,p.patron,p.slug].join(" ")).includes(q));
    }
    return list;
  }, [search, kind, activeDoyenne, paroisses]);

  const doyenneNames = doyennes.map(d => d.name);
  const mapsQuery = selected
    ? selected.google_maps_url
      ? null
      : `${selected.name} ${selected.city ?? ""} Togo`
    : null;

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title={selected ? selected.name + " — Archidiocèse de Lomé" : "Paroisses et doyennés — Archidiocèse de Lomé"}
        description={selected ? [selected.name, selected.doyenne_name, selected.address, "Horaires des messes et équipe sacerdotale"].filter(Boolean).join(" · ")
          : "Recherchez une paroisse, une quasi-paroisse ou une communauté de Lomé par nom, localité ou doyenné."}
        noindex={Boolean(slug && !loading && !error && !selected)}
        canonicalPath={selected || !slug ? path : undefined}
        image={selected?.image_url ?? undefined}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": selected ? "WebPage" : "CollectionPage",
          name: selected?.name ?? "Paroisses de l’Archidiocèse de Lomé",
          url: "https://archidiocesedelome.tg" + path,
        }}
      />
      <Navbar />
      <main id="contenu">
      {/* Hero */}
      <section className="bg-navy-dark pt-32 md:pt-36 pb-12 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 mb-4 px-3 py-1.5 rounded-full border border-gold-light/30 bg-gold/10">
            <Church className="w-3.5 h-3.5 text-gold-light" />
            <span className="text-gold-light text-xs font-semibold tracking-wider uppercase">
              {paroisses.length} structures · {doyenneNames.length} doyennés
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-primary-foreground mb-3">
            {selected ? selected.name : <>Paroisses de l’<span className="gold-text">Archidiocèse de Lomé</span></>}
          </h1>
          <p className="text-primary-foreground/60 text-sm md:text-base max-w-xl mx-auto mb-8">
            Retrouvez une communauté, son équipe et les horaires des messes.
          </p>
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="search"
              aria-label="Rechercher une paroisse" placeholder="Nom, localité ou doyenné…"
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
          <div className="flex flex-wrap justify-center gap-2 mb-5">
            {Object.entries({"": "Toutes", ...types}).map(([key,label]) => (
              <button key={key} aria-pressed={kind === key} onClick={() => setKind(key)}
                className={"rounded-full border px-4 py-2 text-sm " + (kind === key ? "bg-navy-dark text-white" : "bg-card text-foreground")}>
                {label}
              </button>
            ))}
          </div>
          <div role="status" className="text-muted-foreground text-sm mb-6 text-center">
            {error ? "Chargement incomplet. Veuillez réessayer." : loading ? "Chargement…" :
              slug && !selected ? "Fiche introuvable." : filtered.length ? filtered.length + " résultat" + (filtered.length > 1 ? "s" : "") : "Aucun résultat."}
            {(search || kind || activeDoyenne || slug) && <button className="ml-3 underline" onClick={() => {
              setSearch(""); setKind(""); setActiveDoyenne(null); navigate("/paroisses", { replace: true });
            }}>Tout afficher</button>}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((p) => (
              <Link
                key={p.id}
                to={"/paroisses/" + encodeURIComponent(p.slug)}
                className="text-left p-5 shadow-sm border-t-2 hover:border-gold rounded-xl bg-card border border-border card-hover group"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg gold-gradient flex items-center justify-center flex-shrink-0">
                    <Church className="w-5 h-5 text-navy-dark" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-xs font-semibold text-gold-dark">{types[p.type] ?? p.type}</span>
                    <h3 className="font-serif font-semibold text-foreground text-lg leading-snug mb-1.5 group-hover:text-gold-dark transition-colors">
                      {p.name}
                    </h3>
                    <div className="flex items-center gap-1 text-muted-foreground text-xs mb-1">
                      <MapPin className="w-3 h-3" /> {p.doyenne_name}
                    </div>
                    {p.patron && (
                      <div className="flex items-center gap-1 text-muted-foreground text-xs">
                        <Clock className="w-3 h-3" /> {p.patron}
                      </div>
                    )}
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-gold-dark transition-colors flex-shrink-0" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      </main>
      {/* Detail dialog */}
      {selected && (
        <div
          ref={dialog} role="dialog" aria-label={selected.name}
          aria-modal="true"
          className="fixed inset-0 z-[150] flex items-end md:items-center justify-center p-0 md:p-4 animate-fade-in"
        >
          <div className="absolute inset-0 bg-navy-dark/70 backdrop-blur-sm" onClick={() => navigate("/paroisses", { replace: true })} />
          <div className="relative bg-ivory w-full md:max-w-3xl max-h-[92vh] md:rounded-2xl overflow-hidden shadow-2xl flex flex-col">
            <div className="bg-navy-dark text-primary-foreground p-6 relative">
              <button
                onClick={() => navigate("/paroisses", { replace: true })}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors"
                data-initial-focus aria-label="Fermer"
              >
                <X className="w-4 h-4" />
              </button>
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-gold-light mb-1">
                {selected.doyenne_name}
              </p>
              <h2 className="font-serif text-xl md:text-2xl font-bold pr-10">{selected.name}</h2>
            </div>

            <div className="overflow-y-auto p-6 space-y-6">
              {selected.image_url && <img src={selected.image_url} alt={selected.name} className="w-full rounded-xl max-h-72 object-contain" />}
              {/* Clergé */}
              <section>
                <h3 className="font-serif text-base font-bold text-foreground mb-3">Équipe pastorale</h3>
                <div className="space-y-2">
                  {loadingTeam ? "Chargement…" : clergy.length === 0 ? (
                    <p className="text-sm text-muted-foreground italic">Les noms des membres de l’équipe pastorale ne sont pas encore publiés.</p>
                  ) : (
                    clergy.map((c) => (
                      <div key={c.id} className="flex items-center gap-3 p-3 rounded-lg bg-card border border-border">
                        <div className="w-9 h-9 rounded-full bg-gold/10 flex items-center justify-center"><User className="w-4 h-4 text-gold-dark" /></div>
                        <div>
                          <p className="text-xs text-muted-foreground">{c.fonction_canonique?.trim() || roles[c.role ?? ""] || c.role}</p>
                          <p className="text-sm font-serif font-semibold text-foreground">{c.full_name}</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </section>

              {/* Contacts */}
              {(selected.address || selected.city || selected.phone || selected.email) && (
                <section>
                  <h3 className="font-serif text-base font-bold text-foreground mb-3">Contacts</h3>
                  <ul className="space-y-2 text-sm">
                    {(selected.address || selected.city) && (
                      <li className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-gold-dark mt-0.5 flex-shrink-0" />
                        <span>{[selected.address, selected.city].filter(Boolean).join(", ")}</span>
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
              {!hasMassSchedule && <section className="rounded-xl border border-gold-light bg-ivory p-4 text-sm">
                <h3 className="font-serif font-bold text-base mb-1">Horaires des messes</h3>
                <p>Les horaires ne sont pas encore publiés. Avant de vous déplacer, renseignez-vous auprès de la communauté.</p>
                <div className="mt-2 font-semibold text-primary underline underline-offset-4">
                  {selected.phone ? <a href={`tel:${selected.phone}`}>Appeler la communauté</a> :
                   selected.email ? <a href={`mailto:${selected.email}`}>Écrire à la communauté</a> :
                   <Link to="/contact">Contacter l’archevêché</Link>}
                </div>
              </section>}
              {(hasMassSchedule || selected.langues_messes) && (
                <section>
                  {hasMassSchedule && <h3 className="font-serif text-base font-bold text-foreground mb-3">Horaires des messes</h3>}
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
                  <h3 className="font-serif text-base font-bold text-foreground mb-3">Adoration / Confessions</h3>
                  <p className="text-sm text-foreground">{selected.adoration}</p>
                </section>
              )}

              {/* Réseaux sociaux */}
              {(selected.facebook || selected.youtube || selected.tiktok || selected.instagram || selected.whatsapp || selected.site_web) && (
                <section>
                  <h3 className="font-serif text-base font-bold text-foreground mb-3">Réseaux sociaux</h3>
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
                  <h3 className="font-serif text-base font-bold text-foreground mb-3">Localisation indicative</h3>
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
