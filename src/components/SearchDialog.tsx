import records from "@/data/decret249a.json";
import { publishedTeam } from "@/data/annuaire2026";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, X, FileText, Newspaper, ArrowRight, User, Church } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import {
  curieDiocesaine,
  conseilPresbyteral,
  officeLiturgie,
  cdae,
  servicesData,
  oeuvresData,
} from "@/data/diocese";

import { useConseilPresbyteral } from '@/hooks/useConseilPresbyteral';

type StaticEntry = { label: string; href: string; section: string };
type PersonEntry = { name: string; role: string; href: string; section: string };
type ParoisseEntry = { nom: string; team: string; doyenne: string; href: string };

const STATIC_PAGES: StaticEntry[] = [
  { label: "Accueil", href: "/", section: "Site" },
  { label: "Archevêque de Lomé", href: "/archeveque-de-lome", section: "Archidiocèse" },
  { label: "Coin de l'Archevêque", href: "/archeveque/coin", section: "Archidiocèse" },
  { label: "Histoire", href: "/archidiocese/histoire", section: "Archidiocèse" },
  { label: "Organisation", href: "/archidiocese/organisation", section: "Archidiocèse" },
  { label: "Curie diocésaine", href: "/organisation/curie", section: "Organisation" },
  { label: "Annuaire du clergé", href: "/organisation/annuaire", section: "Organisation" },
  { label: "Conseil presbytéral", href: "/organisation/conseil-presbyteral", section: "Organisation" },
  { label: "Office de la Liturgie", href: "/organisation/office-liturgie", section: "Organisation" },
  { label: "CDAE", href: "/organisation/cdae", section: "Organisation" },
  { label: "Tous les services diocésains", href: "/archidiocese/services", section: "Services" },
  { label: "Services administratifs", href: "/services/administratifs", section: "Services" },
  { label: "Communications", href: "/services/communications", section: "Services" },
  { label: "Service du droit", href: "/services/droit", section: "Services" },
  { label: "Catéchèse", href: "/services/catechese", section: "Services" },
  { label: "Pastorale de la famille", href: "/services/pastorale-famille", section: "Services" },
  { label: "Pastorale des jeunes", href: "/services/pastorale-jeunes", section: "Services" },
  { label: "Pastorale des vocations", href: "/services/vocations", section: "Services" },
  { label: "Pastorale de la santé", href: "/services/sante", section: "Services" },
  { label: "Liturgie & musique sacrée", href: "/services/liturgie", section: "Services" },
  { label: "OCDI / Développement Humain Intégral", href: "/services/ocdi", section: "Services" },
  { label: "Enseignement catholique", href: "/services/enseignement", section: "Services" },
  { label: "Prêtres en mission à l'étranger", href: "/services/missions", section: "Services" },
  { label: "Œuvres diocésaines", href: "/services/oeuvres", section: "Services" },
  { label: "Sacrements", href: "/sacrements", section: "Spiritualité" },
  { label: "Paroisses", href: "/paroisses", section: "Communauté" },
  { label: "Nominations", href: "/archidiocese/nominations", section: "Archidiocèse" },
  { label: "Œuvres, Aumôneries & Institutions", href: "/oeuvres-aumoneries-institutions", section: "Archidiocèse" },
  { label: "Contact", href: "/contact", section: "Site" },
];

// Build people index from diocese data
const PEOPLE: PersonEntry[] = (() => {
  const list: PersonEntry[] = [];
  curieDiocesaine.forEach((s) =>
    (s.members ?? []).forEach((m) =>
      list.push({ name: m.name, role: m.role, href: "/organisation/curie", section: "Curie" }),
    ),
  );
  list.push({
    name: conseilPresbyteral.president.name,
    role: conseilPresbyteral.president.role,
    href: "/organisation/conseil-presbyteral",
    section: "Conseil presbytéral",
  });
  conseilPresbyteral.members.forEach((m) =>
    list.push({ name: m.name, role: m.role, href: "/organisation/conseil-presbyteral", section: "Conseil presbytéral" }),
  );
  officeLiturgie.members.forEach((m) =>
    list.push({ name: m.name, role: m.role, href: "/organisation/office-liturgie", section: "Office Liturgie" }),
  );
  list.push({ name: cdae.president.name, role: cdae.president.role, href: "/organisation/cdae", section: "CDAE" });
  cdae.members.forEach((m) =>
    list.push({ name: m.name, role: m.role, href: "/organisation/cdae", section: "CDAE" }),
  );
  cdae.economat.members.forEach((m) =>
    list.push({ name: m.name, role: m.role, href: "/organisation/cdae", section: "Économat" }),
  );

  const svcMap: Record<string, string> = {
    administratifs: "/services/administratifs",
    communications: "/services/communications",
    droit: "/services/droit",
    catechese: "/services/catechese",
    sante: "/services/sante",
    caritas: "/services/ocdi",
  };
  Object.entries(servicesData).forEach(([key, svc]: [string, { title: string; members?: {name: string; role: string}[]; sections?: {title: string; members?: {name: string; role: string}[]}[] }]) => {
    const href = svcMap[key] ?? "/archidiocese/services";
    (svc.members ?? []).forEach((m) =>
      list.push({ name: m.name, role: m.role, href, section: svc.title }),
    );
    (svc.sections ?? []).forEach((sec) =>
      (sec.members ?? []).forEach((m) =>
        list.push({ name: m.name, role: m.role, href: "/archidiocese/services", section: sec.title }),
      ),
    );
  });

  records.forEach(r => list.push({
    name: r.name, role: r.role + " · " + r.place, section: r.category,
    href: "/organisation/annuaire",
  }));
  // dedupe by name+role+href
  const seen = new Set<string>();
  return list.filter((p) => {
    const k = `${p.name}|${p.role}|${p.href}`;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
})();

const OEUVRES_ITEMS: StaticEntry[] = oeuvresData.flatMap((g) =>
  g.items.map((it) => ({ label: it, href: "/oeuvres-aumoneries-institutions", section: g.category })),
);

const SearchDialog = ({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) => {
  const publishedCouncil = useConseilPresbyteral(undefined,open);
  const [parishes, setParishes] = useState<ParoisseEntry[]>([]);
  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    supabase.from("paroisses")
      .select("name,slug,doyennes(name),paroisse_clergy(full_name,role,fonction_canonique)")
      .eq("status", "published").order("name")
      .then(({ data }) => {
        if (!cancelled) setParishes((data ?? []).map(p => ({
          nom: p.name, doyenne: p.doyennes?.name ?? "",
          team: publishedTeam(p.paroisse_clergy).map(c => c.full_name).join(" · "),
          href: "/paroisses/" + encodeURIComponent(p.slug),
        })));
      });
    return () => { cancelled = true; };
  }, [open]);
  const [q, setQ] = useState("");
  const [articles, setArticles] = useState<{ title: string; slug: string; excerpt: string | null }[]>([]);

  useEffect(() => {
    if (!open) return;
    supabase
      .from("articles")
      .select("title,slug,excerpt")
      .eq("status", "published")
      .order("published_at", { ascending: false })
      .limit(100)
      .then(({ data }) => setArticles(data ?? []));
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
      if (e.key === "Escape") onOpenChange(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  const norm = (s: string) =>
    s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  const results = useMemo(() => {
    if (!q.trim())
      return {
        pages: STATIC_PAGES.slice(0, 8),
        people: [] as PersonEntry[],
        paroisses: [] as ParoisseEntry[],
        oeuvres: [] as StaticEntry[],
        arts: articles.slice(0, 4),
      };
    const nq = norm(q);
    return {
      pages: STATIC_PAGES.filter((p) => norm(p.label).includes(nq) || norm(p.section).includes(nq)).slice(0, 8),
      people: (publishedCouncil.data ? [...PEOPLE.filter(p=>p.section!=='Conseil presbytéral'),{name:publishedCouncil.data.term.president_name,role:'Président — Archevêque de Lomé',href:'/organisation/conseil-presbyteral',section:'Conseil presbytéral'},...publishedCouncil.data.members.filter(m=>m.status==='active').map(m=>({name:m.official_name,role:m.decree_function??publishedCouncil.data?.categories.find(c=>c.id===m.category_id)?.label??'Membre',href:'/organisation/conseil-presbyteral',section:'Conseil presbytéral'}))] : PEOPLE).filter((p) => norm(p.name).includes(nq) || norm(p.role).includes(nq)).slice(0, 10),
      paroisses: parishes.filter(
        (p) => norm(p.nom).includes(nq) || norm(p.team).includes(nq) || norm(p.doyenne).includes(nq),
      ).slice(0, 10),
      oeuvres: OEUVRES_ITEMS.filter((o) => norm(o.label).includes(nq)).slice(0, 8),
      arts: articles
        .filter((a) => norm(a.title).includes(nq) || norm(a.excerpt ?? "").includes(nq))
        .slice(0, 6),
    };
  }, [q, parishes, articles,publishedCouncil.data]);

  if (!open) return null;

  const totalCount =
    results.pages.length +
    results.people.length +
    results.paroisses.length +
    results.oeuvres.length +
    results.arts.length;

  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center pt-20 md:pt-28 px-4 animate-fade-in" role="dialog" aria-modal>
      <button aria-label="Fermer" className="absolute inset-0 bg-navy-dark/60 backdrop-blur-sm" onClick={() => onOpenChange(false)} />
      <div className="relative w-full max-w-2xl rounded-2xl bg-ivory border border-gold-light/40 shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-5 py-4 border-b border-gold-light/30">
          <Search className="w-5 h-5 text-gold-dark shrink-0" />
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Rechercher un nom, une paroisse, un service, une actualité…"
            className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground text-base"
          />
          <button onClick={() => onOpenChange(false)} className="text-muted-foreground hover:text-foreground" aria-label="Fermer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {results.pages.length > 0 && (
            <div className="px-3 py-2">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground mb-2">Pages</p>
              <ul className="space-y-0.5">
                {results.pages.map((p) => (
                  <li key={p.href + p.label}>
                    <Link
                      to={p.href}
                      onClick={() => onOpenChange(false)}
                      className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg hover:bg-gold/10 group"
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <FileText className="w-4 h-4 text-gold-dark shrink-0" />
                        <span className="text-sm text-foreground truncate">{p.label}</span>
                        <span className="text-[10px] text-muted-foreground uppercase tracking-wider hidden sm:inline">{p.section}</span>
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-gold-dark transition" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {results.people.length > 0 && (
            <div className="px-3 py-2 border-t border-gold-light/20">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground mb-2">Personnes</p>
              <ul className="space-y-0.5">
                {results.people.map((p, i) => (
                  <li key={`${p.name}-${i}`}>
                    <Link
                      to={p.href}
                      state={p.href === "/organisation/annuaire" ? { person: p.name } : undefined}
                      onClick={() => onOpenChange(false)}
                      className="flex items-start gap-2.5 px-3 py-2.5 rounded-lg hover:bg-gold/10"
                    >
                      <User className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm text-foreground font-medium truncate">{p.name}</span>
                        <span className="block text-xs text-muted-foreground truncate">{p.role}</span>
                      </span>
                      <span className="text-[10px] text-muted-foreground uppercase tracking-wider hidden sm:inline whitespace-nowrap">{p.section}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {results.paroisses.length > 0 && (
            <div className="px-3 py-2 border-t border-gold-light/20">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground mb-2">Paroisses</p>
              <ul className="space-y-0.5">
                {results.paroisses.map((p, i) => (
                  <li key={`${p.nom}-${i}`}>
                    <Link
                      to={p.href}
                      onClick={() => onOpenChange(false)}
                      className="flex items-start gap-2.5 px-3 py-2.5 rounded-lg hover:bg-gold/10"
                    >
                      <Church className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm text-foreground font-medium truncate">{p.nom}</span>
                        <span className="block text-xs text-muted-foreground truncate">{p.team}</span>
                      </span>
                      <span className="text-[10px] text-muted-foreground uppercase tracking-wider hidden sm:inline whitespace-nowrap">{p.doyenne.replace(/^[IVX]+\.\s*/, "")}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {results.oeuvres.length > 0 && (
            <div className="px-3 py-2 border-t border-gold-light/20">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground mb-2">Œuvres & Aumôneries</p>
              <ul className="space-y-0.5">
                {results.oeuvres.map((o, i) => (
                  <li key={`${o.label}-${i}`}>
                    <Link
                      to={o.href}
                      onClick={() => onOpenChange(false)}
                      className="flex items-start gap-2.5 px-3 py-2.5 rounded-lg hover:bg-gold/10"
                    >
                      <FileText className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" />
                      <span className="min-w-0 flex-1 text-sm text-foreground">{o.label}</span>
                      <span className="text-[10px] text-muted-foreground uppercase tracking-wider hidden sm:inline whitespace-nowrap">{o.section}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {results.arts.length > 0 && (
            <div className="px-3 py-2 border-t border-gold-light/20">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground mb-2">Actualités</p>
              <ul className="space-y-0.5">
                {results.arts.map((a) => (
                  <li key={a.slug}>
                    <Link
                      to={`/actualites/${a.slug}`}
                      onClick={() => onOpenChange(false)}
                      className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg hover:bg-gold/10"
                    >
                      <Newspaper className="w-4 h-4 text-gold-dark shrink-0" />
                      <span className="text-sm text-foreground truncate">{a.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {q.trim() && totalCount === 0 && (
            <p className="text-center text-sm text-muted-foreground py-10">Aucun résultat pour « {q} ».</p>
          )}
        </div>

        <div className="px-5 py-2.5 border-t border-gold-light/20 text-[11px] text-muted-foreground flex items-center justify-between">
          <span>Astuce : <kbd className="px-1.5 py-0.5 rounded bg-card border border-border font-mono">⌘K</kbd> pour ouvrir</span>
          <span>Échap pour fermer</span>
        </div>
      </div>
    </div>
  );
};

export default SearchDialog;
