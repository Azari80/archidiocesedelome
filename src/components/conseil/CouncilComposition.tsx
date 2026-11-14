import { useState } from 'react';
import { Crown,FileText,Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select,SelectTrigger,SelectValue,SelectContent,SelectItem } from '@/components/ui/select';
import { normalizeCouncil,verifiedStructures } from '@/lib/conseil';
import { useConseilPresbyteral } from '@/hooks/useConseilPresbyteral';
type Data = NonNullable<ReturnType<typeof useConseilPresbyteral>['data']>;
export function CouncilComposition({data,preview=false}:{data:Data;preview?:boolean}) {
 const [q,setQ]=useState(''),[cat,setCat]=useState('all'),[doy,setDoy]=useState('all');
 const structures=verifiedStructures(data.structures);
 const doyennes=[...new Set(structures.map(s=>s.doyenne).filter((v):v is string=>!!v))].sort();
 const active=data.members.filter(m=>m.status==='active');
 const filtered=active.filter(m=>{
  const ss=structures.filter(s=>s.participation_id===m.id);
  return (cat==='all'||m.category_id===cat)&&(doy==='all'||ss.some(s=>s.doyenne===doy))&&normalizeCouncil([m.official_name,m.decree_function,...ss.map(s=>s.label+' '+(s.doyenne??''))].join(' ')).includes(normalizeCouncil(q));
 });
 return <div className="space-y-8">
  {preview&&<p className="border-l-4 border-gold bg-gold/10 p-3 text-gold-dark font-semibold">Aperçu privé — {data.term.status==='draft'?'Brouillon':'Archive'} — non publié</p>}
  <section className="border-b border-gold-light pb-6 flex gap-4 items-start"><Crown className="text-gold-dark shrink-0 w-8 h-8"/><div><p className="text-gold-dark text-xs uppercase">Président</p><h2 className="font-serif text-2xl text-navy-dark">{data.term.president_name}</h2><p className="text-muted-foreground">Archevêque de Lomé</p></div></section>
  <section><h2 className="font-serif text-3xl text-navy-dark">Conseil presbytéral de l’Archidiocèse de Lomé</h2><div className="flex flex-wrap gap-x-6 gap-y-2 mt-3 text-muted-foreground"><span>Décret n° {data.term.decree??'Non daté'}</span><span>{data.term.starts_on?`Prise d’effet : ${new Date(data.term.starts_on+'T12:00:00').toLocaleDateString('fr-FR')}`:'État historique non daté'}</span>{data.term.duration_years&&<span>Durée : {data.term.duration_years} ans</span>}</div>{data.pdf&&<Button asChild variant="outline" className="mt-4"><a href={data.pdf} target="_blank" rel="noopener noreferrer"><FileText className="w-4 h-4 mr-2"/>Décret officiel PDF</a></Button>}</section>
  <div className="grid sm:grid-cols-2 lg:grid-cols-5 border-y border-border py-4 gap-4">{data.categories.map(c=><div key={c.id}><span className="font-serif text-2xl text-gold-dark">{active.filter(m=>m.category_id===c.id).length}</span><p className="text-sm text-navy-dark">{c.label}</p></div>)}</div>
  <div className="grid md:grid-cols-3 gap-3"><div className="relative"><Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground"/><Input aria-label="Rechercher dans le Conseil" className="pl-9" placeholder="Nom, fonction ou structure" value={q} onChange={e=>setQ(e.target.value)}/></div><Select value={cat} onValueChange={setCat}><SelectTrigger aria-label="Catégorie du Conseil"><SelectValue/></SelectTrigger><SelectContent><SelectItem value="all">Toutes les catégories</SelectItem>{data.categories.map(c=><SelectItem key={c.id} value={c.id}>{c.label}</SelectItem>)}</SelectContent></Select><Select value={doy} onValueChange={setDoy}><SelectTrigger aria-label="Doyenné du Conseil"><SelectValue/></SelectTrigger><SelectContent><SelectItem value="all">Tous les doyennés</SelectItem>{doyennes.map(d=><SelectItem key={d} value={d}>{d}</SelectItem>)}</SelectContent></Select></div>
  <p className="text-sm text-muted-foreground">{filtered.length} membres</p>
  <div className="overflow-x-auto"><table className="w-full text-sm"><thead className="bg-navy-dark text-primary-foreground"><tr>{['N°','Nom','Catégorie','Fonction','Rattachement vérifié'].map(t=><th key={t} className="text-left p-3">{t}</th>)}</tr></thead><tbody>{filtered.map(m=><tr key={m.id} className="border-b border-border"><td className="p-3 text-gold-dark">{m.official_number}</td><td className="p-3 font-medium min-w-48">{m.official_name}</td><td className="p-3">{data.categories.find(c=>c.id===m.category_id)?.label??'Historique'}</td><td className="p-3">{m.decree_function??'Non précisée au décret'}</td><td className="p-3 min-w-48">{structures.filter(s=>s.participation_id===m.id).map(s=><p key={s.id}>{s.label}{s.doyenne&&<span className="block text-muted-foreground text-xs">{s.doyenne}</span>}</p>)}{!structures.some(s=>s.participation_id===m.id)&&<span className="text-muted-foreground">Non renseigné</span>}</td></tr>)}</tbody></table>{!filtered.length&&<p className="py-8 text-center text-muted-foreground">Aucun membre trouvé.</p>}</div>
 </div>;
}