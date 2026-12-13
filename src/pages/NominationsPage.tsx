import Seo from "@/components/Seo";
import { useMemo, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FileText, ExternalLink, Calendar, Download, Search } from "lucide-react";
import { useNominations } from "@/hooks/useNominations";

const NominationsPage = () => {
  const { items, loading } = useNominations();
  const [year, setYear] = useState<string>("all");
  const [category, setCategory] = useState<string>("all");
  const [q, setQ] = useState("");

  const years = useMemo(() => Array.from(new Set(items.map((i) => i.year))).sort((a, b) => b - a), [items]);
  const categories = useMemo(
    () => Array.from(new Set(items.map((i) => i.category).filter(Boolean) as string[])),
    [items]
  );

  const filtered = items.filter((n) => {
    if (year !== "all" && String(n.year) !== year) return false;
    if (category !== "all" && (n.category ?? "") !== category) return false;
    if (q) {
      const s = q.toLowerCase();
      const hay = `${n.title} ${n.excerpt ?? ""} ${n.decree_number ?? ""} ${n.category ?? ""}`.toLowerCase();
      if (!hay.includes(s)) return false;
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-background">
      <Seo title="Nominations diocésaines — Archidiocèse de Lomé" description="Consultez les nominations et les actes officiels de l’Archidiocèse de Lomé." />
      <Navbar />

      <section className="relative pt-32 md:pt-36 pb-12 md:pb-16 px-4 bg-navy-dark text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-16 h-0.5 gold-gradient mx-auto mb-6" />
          <h1 className="text-3xl md:text-5xl font-serif font-bold mb-4">Nominations diocésaines</h1>
          <p className="text-primary-foreground/75 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
            Retrouvez ici les nominations, affectations et communications officielles publiées par l'Archidiocèse de Lomé.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-20 px-4 bg-ivory">
        <div className="max-w-5xl mx-auto">
          {/* Filtres */}
          <div className="flex flex-col md:flex-row gap-3 mb-8 p-4 rounded-xl bg-card border border-gold-light/30">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Rechercher une nomination, un décret…"
                className="w-full pl-10 pr-3 h-11 rounded-lg border border-input bg-background text-sm"
              />
            </div>
            <select value={year} onChange={(e) => setYear(e.target.value)} className="h-11 px-3 rounded-lg border border-input bg-background text-sm">
              <option value="all">Toutes les années</option>
              {years.map((y) => <option key={y} value={y}>{y}</option>)}
            </select>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="h-11 px-3 rounded-lg border border-input bg-background text-sm">
              <option value="all">Toutes catégories</option>
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {loading ? (
            <p className="text-sm text-muted-foreground text-center py-10">Chargement…</p>
          ) : filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border bg-card/50 p-10 text-center">
              <p className="text-muted-foreground text-sm italic">
                Aucune nomination disponible pour le moment.
              </p>
            </div>
          ) : (
            <div className="grid gap-5 md:gap-6">
              {filtered.map((d) => (
                <article
                  key={d.id}
                  className="relative rounded-2xl border border-gold-light/30 bg-card p-6 md:p-8 shadow-sm card-hover overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-1 gold-gradient" />
                  <div className="flex flex-col md:flex-row gap-6">
                    {d.cover_image_url && (
                      <img
                        src={d.cover_image_url}
                        alt={d.title}
                        loading="lazy" decoding="async"
                        className="w-full md:w-44 h-44 object-cover rounded-xl shrink-0"
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <span className="px-3 py-1 rounded-full gold-gradient text-navy-dark text-xs font-bold uppercase tracking-wider">
                          {d.year}
                        </span>
                        {d.decree_number && (
                          <span className="inline-flex items-center gap-1.5 text-muted-foreground text-xs">
                            <Calendar className="w-3.5 h-3.5" /> {d.decree_number}
                          </span>
                        )}
                        {d.category && (
                          <span className="text-xs text-gold-dark font-semibold uppercase tracking-wider">{d.category}</span>
                        )}
                      </div>
                      <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mb-3">{d.title}</h2>
                      {d.excerpt && (
                        <p className="text-muted-foreground leading-relaxed text-sm md:text-base mb-5">{d.excerpt}</p>
                      )}

                      {d.pdf_url ? (
                        <div className="flex flex-wrap gap-3">
                          <a
                            href={d.pdf_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg gold-gradient text-navy-dark font-semibold text-sm hover:opacity-90 transition-opacity"
                          >
                            <FileText className="w-4 h-4" />
                            Consulter en ligne
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                          <a
                            href={d.pdf_url}
                            download
                            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border-2 border-gold-dark text-navy-dark font-semibold text-sm hover:bg-gold/10 transition-colors"
                          >
                            <Download className="w-4 h-4" />
                            Télécharger le PDF
                          </a>
                        </div>
                      ) : (
                        <p className="inline-block px-4 py-2 rounded-lg bg-muted text-muted-foreground text-sm italic">
                          Document bientôt disponible
                        </p>
                      )}

                      {d.published_at && (
                        <p className="text-xs text-muted-foreground mt-4">
                          Publié le {new Date(d.published_at).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}
                        </p>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default NominationsPage;
