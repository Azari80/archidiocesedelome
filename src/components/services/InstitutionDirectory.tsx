import { useState } from "react";
import { BookOpen, Church, Compass, Globe2, HeartHandshake, Landmark, Radio, Search, X } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { zones } from "@/data/responsabilites";

type Entry = { title: string; lead?: string; regions?: typeof zones };
type Group = { title: string; items: Entry[] };

export function institutionEntry(line: string): Entry {
  const [title, ...rest] = line.split(" — ");
  return { title, lead: rest.join(" — "), regions: title === "Coordination des prêtres en mission à l’étranger" ? zones : undefined };
}

const fold = (s: string) => s.toLowerCase().replace(/œ/g, "oe").normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();

function symbol(title: string) {
  if (/Formation/.test(title)) return BookOpen;
  if (/Aumôneries/.test(title)) return HeartHandshake;
  if (/Communications/.test(title)) return Radio;
  if (/Directions/.test(title)) return Landmark;
  if (/interdiocésains/.test(title)) return Globe2;
  if (/Centres/.test(title)) return Church;
  return Compass;
}

export default function InstitutionDirectory({ groups }: { groups: Group[] }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<string[]>([groups[0]?.title ?? ""]);
  const [collapsed, setCollapsed] = useState<string[]>([]);
  const term = fold(query);
  const words = term.split(" ");
  const visible = groups.map(group => ({
    ...group, items: group.items.filter(item => {
      const haystack = fold([group.title, item.title, item.lead].join(" "));
      return words.every(word => haystack.includes(word));
    })
  })).filter(group => group.items.length);
  const count = visible.reduce((sum, group) => sum + group.items.length, 0);
  const titles = visible.map(group => group.title);
  const expanded = term ? titles.filter(title => !collapsed.includes(title)) : open;
  const change = (next: string[]) => term ? setCollapsed(titles.filter(t => !next.includes(t))) : setOpen(next);
  const all = titles.every(t => expanded.includes(t));
  const reset = () => { setQuery(""); setCollapsed([]); };

  return <div className="institution-list">
    <style>{`
      @keyframes sealRise { from {transform:translateY(4px) rotate(-12deg)} to {transform:none} }
      @media (prefers-reduced-motion:no-preference) {
        .institution-list button[data-state=open] .seal svg {animation:sealRise .45s ease-out}
        .institution-list .seal {transition:transform .25s}
        .institution-list button:hover .seal {transform:scale(1.07)}
      }
      .institution-list button[data-state=open] .seal {background:#f2d594;color:#152740}
      .institution-list button[data-state=open] {background:#10243d;color:white}
      .institution-list button[data-state=open] .total {color:#f2d594}
      .institution-list button:focus-visible {outline:3px solid #ba862b;outline-offset:-4px}
    `}</style>
    <div className="flex flex-wrap items-center gap-3 mb-5">
      <div className="relative flex-1 basis-72">
        <Search aria-hidden className="absolute left-4 top-4 w-5 h-5 text-navy-dark" />
        <input type="search" aria-label="Rechercher un service, un nom ou un lieu"
          placeholder="Service, nom ou lieu…" value={query}
          onChange={e => {setQuery(e.target.value); setCollapsed([]);}}
          className="w-full h-[52px] rounded-xl border border-border bg-card pl-12 pr-10 text-base focus:ring-2 focus:ring-gold [&::-webkit-search-cancel-button]:hidden" />
        {query && <button type="button" aria-label="Effacer la recherche" onClick={reset} className="absolute right-1 top-1 p-3"><X size={20}/></button>}
      </div>
      <span role="status" className="text-sm text-slate-600">{count} {count === 1 ? "fiche" : "fiches"}</span>
      {count > 0 && <button type="button" className="text-sm font-semibold underline underline-offset-4 p-2 text-navy-dark" onClick={() => change(all ? [] : titles)}>{all ? "Tout replier" : "Tout déplier"}</button>}
    </div>
    {!count && <div className="rounded-xl bg-ivory text-center py-8">Aucune fiche trouvée. <button type="button" onClick={reset} className="underline p-2">Revoir toutes les fiches</button></div>}
    <Accordion type="multiple" value={expanded} onValueChange={change} className="space-y-4">
      {visible.map(group => {
        const Icon = symbol(group.title);
        return <AccordionItem key={group.title} value={group.title} className="rounded-2xl border border-border bg-card overflow-hidden shadow-sm">
          <AccordionTrigger className="gap-3 px-3 sm:px-6 text-left hover:no-underline">
            <span className="seal grid place-items-center shrink-0 w-11 h-11 rounded-full bg-ivory text-navy-dark border border-gold/40"><Icon aria-hidden size={23}/></span>
            <span className="flex-1 font-serif text-xl sm:text-2xl font-semibold leading-tight">{group.title}</span>
            <span className="total text-sm tabular-nums text-slate-600">{group.items.length}</span>
          </AccordionTrigger>
          <AccordionContent className="pb-0">
            <ul className="grid md:grid-cols-2 gap-px bg-border">
              {group.items.map((entry,i) => <li key={entry.title+i} className={(entry.regions || (entry.lead?.length ?? 0)>150 ? "md:col-span-2 " : "")+"bg-card p-5 sm:p-7 [overflow-wrap:anywhere]"}>
                <h4 className="font-serif text-xl font-bold leading-tight text-navy-dark">{entry.title}</h4>
                {entry.regions ? <dl className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {entry.regions.map(z => <div key={z.region} className="bg-ivory border-l-2 border-gold rounded-r-lg p-4">
                    <dt className="text-sm font-semibold text-navy-dark">{z.region}</dt>
                    <dd className="mt-1 text-slate-700">{z.responsable}</dd>
                  </div>)}
                </dl> : entry.lead && <p className="mt-3 pl-3 border-l-2 border-gold text-[15px] leading-relaxed text-slate-700">{entry.lead}</p>}
              </li>)}
            </ul>
          </AccordionContent>
        </AccordionItem>;
      })}
    </Accordion>
  </div>;
}
