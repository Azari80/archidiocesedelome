import { useMemo, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import {
  FileText,
  Download,
  Eye,
  Search,
  X,
  BookOpen,
  Music,
  Heart,
  GraduationCap,
  Users,
  Church,
} from "lucide-react";
import { useDocuments, type DocItem } from "@/hooks/useMediatheque";

const ICONS: Record<string, typeof FileText> = {
  FileText,
  BookOpen,
  Music,
  Heart,
  GraduationCap,
  Users,
  Church,
};

const DocumentsPage = () => {
  const { documents, loading } = useDocuments();
  const [active, setActive] = useState<string>("all");
  const [q, setQ] = useState("");
  const [preview, setPreview] = useState<DocItem | null>(null);

  const categories = useMemo(() => {
    const set = new Set<string>();
    documents.forEach((d) => d.category && set.add(d.category));
    return Array.from(set);
  }, [documents]);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return documents.filter((d) => {
      if (active !== "all" && d.category !== active) return false;
      if (term) {
        const hay = `${d.title} ${d.description ?? ""} ${d.category}`.toLowerCase();
        if (!hay.includes(term)) return false;
      }
      return true;
    });
  }, [documents, active, q]);

  const isPdf = (d: DocItem) =>
    (d.format ?? "").toUpperCase().includes("PDF") || /\.pdf($|\?)/i.test(d.file_url);

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="Documents – Archidiocèse de Lomé"
        description="Communiqués, lettres pastorales, décrets, homélies et documents officiels de l'Archidiocèse de Lomé."
      />
      <Navbar />

      <section className="relative pt-32 md:pt-36 pb-12 md:pb-16 px-4 bg-navy-dark text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold-light/40 bg-gold/10 text-gold-light text-xs font-semibold tracking-[0.2em] uppercase">
            <FileText className="w-3.5 h-3.5" /> Médiathèque
          </span>
          <h1 className="mt-5 text-3xl md:text-5xl font-serif font-bold mb-4">Documents</h1>
          <p className="text-primary-foreground/75 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
            Communiqués, lettres pastorales, décrets, homélies et documents officiels de
            l'Archidiocèse de Lomé.
          </p>
          <div className="w-16 h-0.5 gold-gradient mx-auto mt-6" />
        </div>
      </section>

      <section className="py-10 md:py-14 px-4 bg-ivory">
        <div className="max-w-5xl mx-auto">
          <div className="relative max-w-xl mx-auto mb-6">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Rechercher un communiqué, un décret, une homélie…"
              className="w-full pl-10 pr-3 h-12 rounded-lg border border-input bg-card text-sm shadow-sm"
              aria-label="Rechercher un document"
            />
          </div>

          {categories.length > 0 && (
            <div className="flex flex-wrap justify-center gap-2 mb-10">
              <button
                onClick={() => setActive("all")}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  active === "all"
                    ? "bg-navy-dark text-primary-foreground"
                    : "bg-card border border-border text-foreground hover:border-gold-light"
                }`}
              >
                Tous
              </button>
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setActive(c)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    active === c
                      ? "bg-navy-dark text-primary-foreground"
                      : "bg-card border border-border text-foreground hover:border-gold-light"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          )}

          {loading ? (
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="h-20 rounded-xl bg-card border border-border animate-pulse" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <p className="text-center text-muted-foreground py-16">
              Aucun document ne correspond à votre recherche.
            </p>
          ) : (
            <ul className="space-y-3">
              {filtered.map((d) => {
                const Icon = (d.icon && ICONS[d.icon]) || FileText;
                return (
                  <li
                    key={d.id}
                    className="rounded-xl bg-card border border-gold-light/30 p-4 md:p-5 flex flex-col sm:flex-row sm:items-center gap-4 hover:shadow-md transition-shadow"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-gold-dark" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-gold/15 text-gold-dark">
                          {d.category}
                        </span>
                        <span className="text-xs text-muted-foreground">{d.format ?? "PDF"}</span>
                      </div>
                      <p className="font-semibold text-navy-dark mt-1 truncate">{d.title}</p>
                      {d.description && (
                        <p className="text-sm text-muted-foreground mt-0.5 line-clamp-2">
                          {d.description}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {isPdf(d) && (
                        <button
                          onClick={() => setPreview(d)}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gold-light/50 text-navy-dark font-semibold text-sm hover:bg-gold/10 transition-colors"
                        >
                          <Eye className="w-4 h-4" /> Aperçu
                        </button>
                      )}
                      <a
                        href={d.file_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        download
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg gold-gradient text-navy-dark font-semibold text-sm hover:opacity-90 transition-opacity"
                      >
                        <Download className="w-4 h-4" /> Télécharger
                      </a>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>

      {preview && (
        <div
          className="fixed inset-0 z-[200] bg-navy-dark/95 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setPreview(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            onClick={() => setPreview(null)}
            aria-label="Fermer"
            className="absolute top-4 right-4 w-11 h-11 inline-flex items-center justify-center rounded-full bg-ivory/10 text-primary-foreground hover:bg-ivory/20 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          <div
            className="w-full max-w-4xl h-[85vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-primary-foreground font-serif text-lg mb-3 truncate">{preview.title}</p>
            <iframe
              src={preview.file_url}
              title={preview.title}
              className="flex-1 w-full rounded-xl bg-ivory shadow-2xl"
            />
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default DocumentsPage;
