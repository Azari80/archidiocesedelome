import { useState } from 'react';
import { Crown, FileText, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { normalizeCouncil, verifiedStructures } from '@/lib/conseil';
import { attachmentGroupLabel, duplicatesText, memberStructures, structureKindLabel } from '@/lib/conseilDisplay';
import { CouncilAttachments } from '@/components/conseil/CouncilAttachments';
import type { useConseilPresbyteral } from '@/hooks/useConseilPresbyteral';
type Data = NonNullable<ReturnType<typeof useConseilPresbyteral>['data']>;
// Annuaire diocésain 2026–2027, rubrique Paroisses, filtre « Curé doyen ».
// Les noms du décret restent inchangés. Les fiches paroissiales développent
// les noms Sylvestre Éloge AGBELEKPO-FIADZE et Jean-Noël AKPABIE.
const deanParishes = [
  [12, 'RP Melchisédech KOUMAZAN', 'I. Doyenné de Lomé-Centre', 'Paroisse Christ-Roi / Kodzoviakopé', 'christ-roi-kodzoviakope'],
  [13, 'RP Sylvestre Eloge AGBELEKPO', 'II. Doyenné de Lomé-Nord 1 (Hédzranawoé)', 'Paroisse Saint Jean Baptiste / Hédzranawoé-Dzia', 'st-jean-baptiste-dzia'],
  [21, 'RP Noël AKPABIE', 'XII. Doyenné du Nord-Est 3 (Abobo)', 'Paroisse Saint Joseph / Kpomé-Akadzamé', 'st-joseph-kpome'],
] as const;

export function CouncilComposition({ data, preview = false }: { data: Data; preview?: boolean }) {
  const [q, setQ] = useState(''), [cat, setCat] = useState('all'), [doy, setDoy] = useState('all'), [institution, setInstitution] = useState('all');
  const structures = verifiedStructures(data.structures);
  // Complément public limité à ce mandat, sans remplacer une fiche validée.
  const additions = preview || !data.term.starts_on?.startsWith('2026-') || data.term.historical ? [] :
    deanParishes.flatMap(([number, name, doyenne, label, slug]) => {
      const member = data.members.find(m => m.official_number === number &&
        normalizeCouncil(m.official_name.trim()) === normalizeCouncil(name) &&
        m.status === 'active' && m.decree_function === 'Curé doyen');
      if (!member || structures.some(s => s.participation_id === member.id && (s.kind === 'paroisse' || s.doyenne))) return [];
      return [{ participation_id: member.id, kind: 'paroisse', pastoral_role: 'Curé doyen', doyenne, label, slug }];
    });
  const searchable = [...structures, ...additions];
  const deaneries = [...new Set(searchable.map(s => s.doyenne).filter((v): v is string => !!v))].sort();
  const institutions = [...new Set(searchable.map(s => s.label))].sort();
  const active = data.members.filter(m => m.status === 'active').sort((a, b) => a.official_number - b.official_number);
  const filtered = active.filter(m => {
    const ss = searchable.filter(s => s.participation_id === m.id);
    return (cat === 'all' || m.category_id === cat) && (doy === 'all' || ss.some(s => s.doyenne === doy)) && (institution === 'all' || ss.some(s => s.label === institution)) && normalizeCouncil([m.official_name, m.decree_function, m.congregation, ...ss.map(s => `${s.label} ${s.pastoral_role ?? ''} ${s.doyenne ?? ''} ${structureKindLabel(s.kind)}`)].join(' ')).includes(normalizeCouncil(q));
  });
  return <div className="space-y-8">
    {preview && <p className="border-l-2 border-gold pl-4 text-gold-dark font-semibold">Présentation publique — aperçu privé, non publié</p>}
    <section className="border-b border-gold-light pb-6 flex gap-4 items-start"><Crown className="text-gold-dark shrink-0 w-8 h-8"/><div className="min-w-0"><p className="text-gold-dark text-xs uppercase">Présidence de l’Archevêque métropolitain</p><h2 className="font-serif text-2xl text-primary break-words">{data.term.president_name}</h2></div></section>
    <section className="space-y-3"><h2 className="font-serif text-3xl text-primary">Conseil presbytéral de l’Archidiocèse de Lomé</h2>{data.term.starts_on && <p className="text-gold-dark font-semibold">Mandat {data.term.starts_on.slice(0, 4)}–{data.term.ends_on?.slice(0, 4) ?? Number(data.term.starts_on.slice(0, 4)) + (data.term.duration_years ?? 0)}</p>}<p className="text-muted-foreground">Décret n° {data.term.decree ?? 'Non daté'}{data.term.starts_on ? ` du ${new Date(data.term.starts_on + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}` : ''}</p><p className="text-sm text-muted-foreground">Seules les structures confirmées sont présentées. La catégorie de représentation au Conseil reste distincte de l’affectation actuelle.</p>{data.pdf && <Button asChild variant="outline"><a href={data.pdf} target="_blank" rel="noopener noreferrer"><FileText className="w-4 h-4 mr-2"/>Décret officiel</a></Button>}</section>
    <div className="grid grid-cols-2 lg:grid-cols-5 border-y border-border py-4 gap-4">{data.categories.map(c => <div key={c.id}><span className="font-serif text-2xl text-gold-dark">{active.filter(m => m.category_id === c.id).length}</span><p className="text-sm text-primary">{c.label}</p></div>)}</div>
    <div className="grid sm:grid-cols-2 gap-3"><div className="relative"><Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground"/><Input aria-label="Rechercher dans le Conseil" className="pl-9" placeholder="Nom, doyenné, école, œuvre ou paroisse" value={q} onChange={e => setQ(e.target.value)}/></div><Select value={cat} onValueChange={setCat}><SelectTrigger aria-label="Catégorie du Conseil"><SelectValue/></SelectTrigger><SelectContent><SelectItem value="all">Toutes les catégories</SelectItem>{data.categories.map(c => <SelectItem key={c.id} value={c.id}>{c.label}</SelectItem>)}</SelectContent></Select><Select value={doy} onValueChange={setDoy}><SelectTrigger aria-label="Doyenné du Conseil"><SelectValue/></SelectTrigger><SelectContent><SelectItem value="all">Tous les doyennés</SelectItem>{deaneries.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}</SelectContent></Select><Select value={institution} onValueChange={setInstitution}><SelectTrigger aria-label="Structure du Conseil" className="[&>span]:truncate"><SelectValue/></SelectTrigger><SelectContent><SelectItem value="all">Toutes les paroisses et institutions</SelectItem>{institutions.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent></Select></div>
    <p className="text-sm text-muted-foreground">{filtered.length} membres</p>
    {data.categories.map(category => {
      const group = filtered.filter(m => m.category_id === category.id);
      if (!group.length) return null;
      return <section key={category.id} className="space-y-4"><div className="border-b border-gold-light pb-3"><h3 className="font-serif text-2xl text-primary">{category.official_label}</h3><p className="text-[11px] uppercase tracking-wider text-gold-dark">Catégorie de représentation au Conseil</p></div><div className="grid md:grid-cols-2 items-start gap-4">{group.map(m => {
        const parish = additions.find(s => s.participation_id === m.id);
        const attachments = memberStructures(structures, m.id);
        // La communauté déjà reprise dans le nom ou en tête de bloc n'est pas répétée.
        const showCongregation = !!m.congregation && !duplicatesText(attachments[0]?.label, m.congregation);
        return <article data-member-number={m.official_number} key={m.id} className="border border-border rounded-md bg-card p-5"><div className="flex gap-3 items-start"><span className="font-serif text-xl text-gold-dark w-7 shrink-0">{m.official_number}</span><div className="min-w-0"><h4 className="font-serif text-lg text-primary break-words">{m.official_name}</h4>{m.decree_function && <p className="text-sm mt-1">{m.decree_function}</p>}{showCongregation && <p className="text-xs text-muted-foreground mt-1">{m.congregation}</p>}</div></div>{parish && <div className="mt-4 ml-10 space-y-1 border border-gold-light/60 bg-ivory p-4">
          <p className="text-xs text-muted-foreground">{parish.doyenne}</p>
          <a className="block font-serif text-base leading-snug text-primary hover:underline" href={'/paroisses/' + parish.slug}>{parish.label}</a>
        </div>}{attachments.length > 0 && <div className="mt-4 ml-10 space-y-2 border border-gold-light/60 bg-ivory p-4">{(preview || attachments.every(s => s.kind === 'institut')) && <p className="text-[11px] uppercase tracking-wider text-gold-dark">{attachmentGroupLabel(attachments)}</p>}<CouncilAttachments omitParishLabel={!preview} rows={structures} participationId={m.id} decreeFunction={m.decree_function}/></div>}</article>;
      })}</div></section>;
    })}
    {!filtered.length && <p className="py-8 text-center text-muted-foreground">Aucun membre trouvé.</p>}
  </div>;
}
