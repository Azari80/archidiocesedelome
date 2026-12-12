import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams, useLocation } from "react-router-dom";
import { Search } from "lucide-react";
import SectionPage from "@/components/SectionPage";
import { supabase } from "@/integrations/supabase/client";
import { appointments, localEntries, searchEntries, type Entry } from "@/data/annuaire";

const categories = Array.from(new Set(["Paroisses","Curie",...appointments.map(r => r.category)]));
const size = 24;
export default function AnnuairePage() {
  const [params, setParams] = useSearchParams();
  const location = useLocation();
  const [q, setQuery] = useState("");
  useEffect(() => {
    setQuery(location.state?.person ?? "");
    setLimit(size);
  }, [location.state]);
  const category = categories.find(c => c === params.get("categorie")) ?? "";
  const [local, setLocal] = useState<Entry[]>([]);
  const [status, setStatus] = useState("loading");
  const [retry, setRetry] = useState(0);
  const [limit, setLimit] = useState(size);
  useEffect(() => {
    let active = true;
    setStatus("loading");
    supabase.from("paroisses")
      .select("name,slug,paroisse_clergy(full_name,role,fonction_canonique)")
      .eq("status","published").then(({data,error}) => {
        if (!active) return;
        const rows = localEntries(data ?? []);
        setLocal(rows);
        setStatus(error || !rows.length ? "error" : "ready");
      });
    return () => { active = false; };
  }, [retry]);
  const results = useMemo(() => searchEntries([...appointments,...local],q,category), [local,q,category]);
  function update(key:string,value:string) {
    if (key === "q") { setQuery(value); setLimit(size); return; }
    const next = new URLSearchParams(params);
    if (value) next.set(key,value); else next.delete(key);
    setParams(next,{replace:true,state:location.state});
    setLimit(size);
  }
  return <SectionPage title="Annuaire du clergé" subtitle="Année pastorale 2026–2027"
    intro="Recherchez un prêtre, un collaborateur, une communauté ou un lieu de mission."
    breadcrumbs={[{label:"Organisation",href:"/archidiocese/organisation"},{label:"Annuaire du clergé"}]}>
    <div className="rounded-2xl bg-card border border-border shadow-sm p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row gap-3">
        <label className="relative flex-1 min-w-0">
          <Search aria-hidden className="absolute left-4 top-4 w-5 h-5 text-gold-dark"/>
          <input className="border border-border rounded-xl w-full pl-12 pr-3 h-[52px] py-3" type="search"
            aria-label="Rechercher dans l’annuaire" placeholder="Nom, fonction, ville ou pays" value={q}
            onChange={e => update("q",e.target.value)}/>
        </label>
        <select className="rounded-xl border border-border bg-background p-3" aria-label="Rubrique" value={category}
          onChange={e => update("categorie",e.target.value)}>
          <option value="">Toutes les rubriques</option>
          {categories.map(c => <option key={c}>{c}</option>)}
        </select>
      </div>
      <div className="mt-4 flex flex-wrap justify-between gap-2 text-sm">
        <span role="status">{results.length} mention{results.length !== 1 && "s"} · Une personne peut exercer plusieurs fonctions.</span>
        {(q || category) && <button className="underline" onClick={() => { setParams({}); setQuery(""); setLimit(size); }}>Réinitialiser</button>}
      </div>
      {status === "loading" && <p>Chargement des équipes paroissiales…</p>}
      {status === "error" && <p role="alert">Équipes paroissiales indisponibles. <button className="underline" onClick={() => setRetry(r=>r+1)}>Réessayer</button></p>}
    </div>
    <p className="text-sm my-6 text-muted-foreground">Sources · Fiches paroissiales publiées et décret n° 249a/2026/IJKAG du 1er août 2026. Les mandats des conseils sont consultables séparément.</p>
    {!results.length && status !== "loading" && <p>Aucune mention trouvée dans les données disponibles. Essayez un autre nom ou une autre rubrique.</p>}
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {results.slice(0,limit).map((r,i) => <li key={i} className="rounded-xl border-t-2 border-t-gold border bg-card shadow-sm p-5 flex flex-col break-words min-w-0">
        <span className="text-xs uppercase tracking-wider text-gold-dark font-semibold">{r.category}</span>
        <h2 className="font-serif text-xl leading-tight mt-3 mb-2 font-bold">{r.name}</h2>
        <p className="text-sm font-semibold">{r.role}</p>
        <p className="text-sm text-muted-foreground mb-4">{r.place}</p>
        {r.slug ? <Link className="mt-auto text-sm underline" to={"/paroisses/"+encodeURIComponent(r.slug)}>Voir la fiche paroissiale</Link>
          : <small className="mt-auto text-muted-foreground">Décret 249a · p. {r.page}</small>}
      </li>)}
    </ul>
    {results.length > limit && <button className="block mx-auto mt-7 px-6 py-3 rounded-xl gold-gradient text-navy-dark font-semibold" onClick={()=>setLimit(limit+size)}>Afficher la suite</button>}
  </SectionPage>;
}
