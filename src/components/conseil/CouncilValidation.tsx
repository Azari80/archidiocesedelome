import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, ShieldCheck, Pencil } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { normalizeCouncil } from '@/lib/conseil';
import { validationRows } from '@/lib/conseilValidation';
import type { CouncilMember, CouncilStructure } from '@/lib/conseil';
import type { useConseilPresbyteral } from '@/hooks/useConseilPresbyteral';

type Data = NonNullable<ReturnType<typeof useConseilPresbyteral>['data']>;
export function CouncilValidation({ data, onEdit }: { data: Data; onEdit?: (member: CouncilMember, structure?: CouncilStructure) => void }) {
  const [search, setSearch] = useState('');
  const rows = validationRows(data.members, data.structures, data.categories);
  const filtered = rows.filter(r => normalizeCouncil([r.member.official_name, r.member.decree_function, r.structure?.label, r.structure?.doyenne].join(' ')).includes(normalizeCouncil(search)));
  const confirmed = rows.filter(r => r.decision === 'Confirmé').length;
  const pending = rows.filter(r => r.decision === 'À confirmer').length;
  const missing = rows.filter(r => r.decision === 'Non renseigné').length;
  const decision = (value: string) => <span className={`inline-flex items-center gap-1 text-xs font-semibold ${value === 'Confirmé' ? 'text-primary' : value === 'À confirmer' ? 'text-gold-dark' : 'text-muted-foreground'}`}>{value === 'Confirmé' && <ShieldCheck className="h-3 w-3"/>}{value}</span>;
  const attachment = (r: typeof rows[number]) => <div className="space-y-2 break-words">
    <p className="text-left font-medium">{r.structure?.label ?? 'Non renseigné'}</p>
    {r.structure?.pastoral_role && <p className="text-left text-sm">Affectation : {r.structure.pastoral_role}</p>}
    {r.structure?.doyenne && <p className="text-left text-sm text-muted-foreground">{r.structure.doyenne}</p>}
    {r.structure?.validity_label && <p className="text-left text-xs text-muted-foreground">Période attestée : {r.structure.validity_label}</p>}
    {r.structure && <p className="text-left text-xs text-muted-foreground">Nature : {r.structure.kind === 'paroisse' ? 'Rattachement pastoral' : 'Rattachement institutionnel'}</p>}
    {decision(r.decision)}
    <p className="text-left text-xs font-medium">{r.sourceLabel}{r.structure?.verification === 'site_recorded' ? ' · Enregistré sur le site, non validé' : ''}</p>
    {r.structure && <p className="text-left text-xs text-muted-foreground break-words">{r.structure.source}</p>}
    {r.structure?.notes && <p className="text-left text-xs border-l-2 border-gold-light pl-2">{r.structure.notes}</p>}
    {onEdit && data.term.status === 'draft' && <Button size="sm" variant="outline" aria-label={`Examiner ${r.member.official_number} ${r.structure?.label ?? 'rattachement manquant'}`} onClick={() => onEdit(r.member, r.structure)}><Pencil className="w-3 h-3 mr-2"/>Examiner</Button>}
  </div>;
  return <div className="space-y-8">
    <header className="border-b border-gold-light pb-6 space-y-3">
      <p className="text-left text-xs uppercase font-semibold text-gold-dark">Validation éditoriale · Privé · {data.term.status === 'draft' ? 'Brouillon' : data.term.status}</p>
      <h2 className="font-serif text-3xl text-primary">Conseil presbytéral de Lomé</h2>
      <p className="text-left text-muted-foreground">Décret n° {data.term.decree} · Ordre officiel du référentiel importé</p>
      <p className="text-left"><span className="text-muted-foreground">Président, distinct des 50 membres : </span>{data.term.president_name}</p>
      {data.pdf && <Button asChild variant="outline"><a href={data.pdf} target="_blank" rel="noopener noreferrer"><FileText className="w-4 h-4 mr-2"/>Décret officiel</a></Button>}
      {!onEdit && <Button asChild variant="outline" className="ml-0 sm:ml-3"><Link to="/admin">Administration</Link></Button>}
    </header>
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-b border-border pb-5">
      {[[data.members.length, 'Membres'], [confirmed, 'Rattachements confirmés'], [pending, 'Rattachements à confirmer'], [missing, 'Membres sans rattachement']].map(([n, label]) => <div key={label}><strong className="text-2xl font-serif text-primary">{n}</strong><p className="text-left text-xs text-muted-foreground">{label}</p></div>)}
    </div>
    <aside className="border-l-2 border-gold px-4 space-y-2 text-sm">
      <p className="text-left">Le décret atteste les noms, catégories et fonctions explicitement renseignées. Les rattachements ont leur propre décision documentaire.</p>
      <p className="text-left text-muted-foreground">Une affectation pastorale ne prouve pas une représentation électorale. Les anciennes pages et la base paroissiale restent à confirmer.</p>
    </aside>
    <Input aria-label="Rechercher une validation" placeholder="Nom, structure ou doyenné" value={search} onChange={e => setSearch(e.target.value)}/>
    <Tabs defaultValue="roster">
      <TabsList className="h-auto flex flex-wrap justify-start"><TabsTrigger value="roster">Les 50 membres</TabsTrigger><TabsTrigger value="reserves">Réserves documentaires</TabsTrigger></TabsList>
      {(['roster', 'reserves'] as const).map(view => <TabsContent key={view} value={view} className="space-y-8 mt-6">
        {data.categories.map(category => {
          const group = filtered.filter(r => r.member.category_id === category.id && (view === 'roster' || r.decision !== 'Confirmé'));
          if (!group.length) return null;
          return <section key={category.id} className="space-y-4">
            <div className="border-b border-border pb-3"><h3 className="text-xl font-serif text-primary">{category.official_label}</h3><p className="text-left text-xs text-muted-foreground">{new Set(group.map(r => r.member.id)).size} membres · Décret 341/2026/IJKAG</p></div>
            <table className="hidden md:table w-full table-fixed text-sm"><thead><tr className="bg-muted">{['N°', 'Nom et fonction attestée', 'Rattachement, provenance et décision'].map((label, i) => <th key={label} className={`p-3 text-left ${i === 0 ? 'w-14' : i === 1 ? 'w-2/5' : ''}`}>{label}</th>)}</tr></thead><tbody>{group.map(r => <tr key={r.structure?.id ?? r.member.id} className="border-b border-border align-top"><td className="p-3 text-gold-dark">{r.member.official_number}</td><td className="p-3 break-words"><p className="text-left font-semibold">{r.member.official_name}</p><p className="text-left mt-2">{r.member.decree_function ?? 'Fonction non renseignée au décret'}</p>{r.member.congregation && <p className="text-left text-sm mt-2">{r.member.congregation}</p>}<p className="text-left text-xs text-muted-foreground mt-3">{r.member.source}</p></td><td className="p-3">{attachment(r)}</td></tr>)}</tbody></table>
            <div className="md:hidden divide-y divide-border">{group.map(r => <article key={r.structure?.id ?? r.member.id} className="py-5 space-y-3"><div className="flex items-start gap-3"><span className="w-7 shrink-0 text-gold-dark font-serif text-xl">{r.member.official_number}</span><div className="min-w-0"><h4 className="text-base font-semibold font-sans break-words">{r.member.official_name}</h4><p className="text-left text-sm mt-1">{r.member.decree_function ?? 'Fonction non renseignée au décret'}</p>{r.member.congregation && <p className="text-left text-sm">{r.member.congregation}</p>}<p className="text-left text-xs text-muted-foreground mt-2">{r.member.source}</p></div></div><div className="pl-10">{attachment(r)}</div></article>)}</div>
          </section>;
        })}
        {!filtered.some(r => view === 'roster' || r.decision !== 'Confirmé') && <p>Aucune réserve correspondant à la recherche.</p>}
      </TabsContent>)}
    </Tabs>
  </div>;
}