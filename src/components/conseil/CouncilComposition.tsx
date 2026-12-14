import { matchesCouncil, publicRoles } from '@/lib/conseilPublic';
import { useState } from 'react';
import { Crown, FileText, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { normalizeCouncil, verifiedStructures } from '@/lib/conseil';
import { attachmentGroupLabel, duplicatesText, memberStructures, structureKindLabel } from '@/lib/conseilDisplay';
import { CouncilAttachments } from '@/components/conseil/CouncilAttachments';
import type { useConseilPresbyteral } from '@/hooks/useConseilPresbyteral';
// Décret 249a, annuaire 2026–2027. Numéro et libellé du Conseil, fonction, lieu et page.
// Le n° 13 figure sous le nom développé AGBELEKPO-FIADZE dans l'annuaire.
const ministries = [
  [1, 'Mgr Laurent KPOGO', 'Vie pastorale, constructions, finances, œuvres pontificales missionnaires, éducation, œuvres sociales et structures sanitaires', 'Vicariat général', 2],
  [2, 'TRP Gratien AKOUETE', 'Modérateur de la Curie', 'Vicariat général', 2],
  [3, 'RP Sévérin GAKPE', 'Responsable', 'Archives diocésaines', 2],
  [3, 'RP Sévérin GAKPE', 'Chargé des prêtres à l’étranger', 'Délégués épiscopaux', 2],
  [9, 'RP Pierre AZIADOME', 'Aumônier', 'Légion de Marie', 4],
  [34, 'RP Germain SACHY', 'Recteur', 'Petit Séminaire Saint Pie X · Agoè-Nyivé', 17],
  [45, 'RP René TETEGAN-BENISSAN', 'Cérémoniaire', 'Office de la liturgie', 3],
  [45, 'RP René TETEGAN-BENISSAN', 'Secrétaire du conseil diocésain', 'Liturgie et sacrements', 4],
  [3,"RP Sévérin GAKPE","Vicaire judiciaire et coordinateur","Tribunal ecclésiastique diocésain",3],
  [3,"RP Sévérin GAKPE","Directeur","Foyer sacerdotal",3],
  [4,"RP Isidore SASSOU","Directeur","Centre Christ Rédempteur",3],
  [4,"RP Isidore SASSOU","Directeur diocésain","Œuvres pontificales missionnaires",3],
  [8,"RP Georges GBAFA","Responsable","Pastorale des vocations",3],
  [8,"RP Georges GBAFA","Secrétaire du conseil diocésain","Séminaires",4],
  [10,"RP Robert KPOMADA","Directeur","CESAL",2],
  [10,"RP Robert KPOMADA","Membre","Santé des prêtres",3],
  [10,"RP Robert KPOMADA","Responsable","Fraternité du clergé diocésain et Œuvre de solidarité sacerdotale",4],
  [12,"RP Melchisédech KOUMAZAN","Membre","Santé des prêtres",3],
  [13,"RP Sylvestre Eloge AGBELEKPO","Aumônier","JEC · Jeunesse étudiante chrétienne",4],
  [15,"RP Alphonse MENSAH-DAKU","Aumônier","Ordre de Saint Jean International · Grande Commanderie Lomé-Est",4],
  [17,"RP Placide TEFE","Directeur","Bureau national de la Bible",3],
  [22,"RP Joseph DZOKPEY","Recteur","Sanctuaire Notre-Dame des Sept Douleurs · Kovié",3],
  [24,"RP Jean Claude DOH","Chargé de communications","Communications sociales",4],
  [27,"RP Charles KUZO","Assesseur","Tribunal ecclésiastique diocésain",3],
  [31,"RP Pierre-Claver CHABI, SVD","Directeur pédagogique","IPR Saint Paul",3],
  [33,"RP Darius ADJANGBA","Membre","Pastorale des vocations",3],
  [35,"RP Didier AKPLE","Économe","Grand Séminaire interdiocésain Saint Jean-Paul II · Lomé",16],
  [36,"RP Crépin KEGUE","Formateur","Grand Séminaire interdiocésain Saint Jean-Paul II · Lomé",16],
  [37,"RP Jean Prosper AGBAGNON, SVD","Recteur","IPR Saint Paul",3],
  [39,"RP Thomas HENYO","Secrétaire du Conseil diocésain du développement humain intégral","OCDI-Caritas",3],
  [40,"RP Martin APETOH","Directeur diocésain","Enseignement religieux",3],
  [41,"RP Denis Alain AHIANDZIPE","Directeur","Centre catéchétique « Parole et Vie »",3],
  [41,"RP Denis Alain AHIANDZIPE","Secrétaire","Conseil diocésain pour la promotion de la nouvelle évangélisation et la catéchèse",4],
  [42,"RP Magloire SOWAH","Aumônier","Forces armées togolaises",4],
  [45,"RP René TETEGAN-BENISSAN","Formateur","Grand Séminaire interdiocésain Saint Jean-Paul II · Lomé",16],
  [48,"RP David GBLAGODO","Aumônier diocésain","Renouveau charismatique",4],
] as const;

type Data = NonNullable<ReturnType<typeof useConseilPresbyteral>['data']>;
// Annuaire 2026–2027. Graphies développées : Désiré Arsène KPODAR,
// Pierre AZIADOMEY (même délégation CCCB), Germain Antoine SACHY,
// Sylvestre Éloge AGBELEKPO-FIADZE et Jean-Noël AKPABIE.
const parishAssignments = [
  [6, 'RP Désiré KPODAR', 'VI. Doyenné de Lomé-Ouest 1 (Klikamé)', 'Paroisse Notre Dame de la Rédemption / Bè-Klikamé', 'nd-redemption-klikame', 'Curé', 'Chargé des jeunes prêtres'],
  [9, 'RP Pierre AZIADOME', 'V. Doyenné de Lomé-Est 2 (Baguida)', 'Paroisse Saint Joseph / Avépozo', 'st-joseph-avepozo', 'Curé doyen', 'Chargé des CCCB'],
  [10, 'RP Robert KPOMADA', 'IX. Doyenné de Lomé-Ouest 4 (Sanguéra)', 'Quasi-paroisse Notre Dame de l’Espérance / Afiadényigban (Franciscains)', 'qp-nd-esperance-afiadenyigban', 'Quasi-curé', 'Directeur des œuvres'],
  [12, 'RP Melchisédech KOUMAZAN', 'I. Doyenné de Lomé-Centre', 'Paroisse Christ-Roi / Kodzoviakopé', 'christ-roi-kodzoviakope', 'Curé doyen', 'Curé doyen'],
  [13, 'RP Sylvestre Eloge AGBELEKPO', 'II. Doyenné de Lomé-Nord 1 (Hédzranawoé)', 'Paroisse Saint Jean Baptiste / Hédzranawoé-Dzia', 'st-jean-baptiste-dzia', 'Curé doyen', 'Curé doyen'],
  [21, 'RP Noël AKPABIE', 'XII. Doyenné du Nord-Est 3 (Abobo)', 'Paroisse Saint Joseph / Kpomé-Akadzamé', 'st-joseph-kpome', 'Curé doyen', 'Curé doyen'],
] as const;

export function CouncilComposition({ data, preview = false }: { data: Data; preview?: boolean }) {
  const [q, setQ] = useState(''), [cat, setCat] = useState('all'), [doy, setDoy] = useState('all'), [institution, setInstitution] = useState('all');
  const categoryLabel = (label: string) => !preview && data.term.starts_on?.startsWith('2026-') && !data.term.historical && /^(elus\s*[-–—]\s*)?ecoles?$/.test(normalizeCouncil(label.trim()))
    ? 'Élus — Enseignement catholique et formation sacerdotale' : label;
  const current = !preview && !data.term.historical && data.term.decree === '341/2026/IJKAG';
  const verified = verifiedStructures(data.structures);
  const structures = current ? publicRoles(verified, data.members) : verified;
  // Complément public limité à ce mandat, sans remplacer une fiche validée.
  const additions = !current ? [] :
    parishAssignments.flatMap(([number, name, doyenne, label, slug, pastoral_role, expected]) => {
      const member = data.members.find(m => m.official_number === number &&
        normalizeCouncil(m.official_name.trim()) === normalizeCouncil(name) &&
        m.status === 'active' && m.decree_function === expected);
      if (!member || structures.some(s => s.participation_id === member.id && (s.kind === 'paroisse' || s.doyenne))) return [];
      return [{ participation_id: member.id, kind: 'paroisse', pastoral_role, doyenne, label, slug }];
    });
  const services = !current ? [] :
    ministries.flatMap(([number, name, pastoral_role, label, page]) => {
      const member = data.members.find(m => m.status === 'active' && m.official_number === number &&
        normalizeCouncil(m.official_name.trim()) === normalizeCouncil(name));
      if (!member || structures.some(s => s.participation_id === member.id &&
        normalizeCouncil(s.label.trim()) === normalizeCouncil(label))) return [];
      return [{ participation_id: member.id, kind: 'service', pastoral_role, label, page, doyenne: null }];
    });
  const searchable = [...structures, ...additions, ...services];
  const deaneries = [...new Set(searchable.map(s => s.doyenne).filter((v): v is string => !!v))].sort();
  const institutions = [...new Set(searchable.map(s => s.label))].sort();
  const active = data.members.filter(m => m.status === 'active').sort((a, b) => a.official_number - b.official_number);
  const filtered = active.filter(m => {
    const ss = searchable.filter(s => s.participation_id === m.id);
    return (cat === 'all' || m.category_id === cat) && (doy === 'all' || ss.some(s => s.doyenne === doy)) && (institution === 'all' || ss.some(s => s.label === institution)) && matchesCouncil([m.official_name, m.decree_function, m.congregation, ...ss.map(s => `${s.label} ${s.pastoral_role ?? ''} ${s.doyenne ?? ''} ${structureKindLabel(s.kind)}`)].join(' '), m.official_name, q, current);
  });
  return <div className="space-y-8">
    {preview && <p className="border-l-2 border-gold pl-4 text-gold-dark font-semibold">Présentation publique — aperçu privé, non publié</p>}
    <section className="border-b border-gold-light pb-6 flex gap-4 items-start"><Crown className="text-gold-dark shrink-0 w-8 h-8"/><div className="min-w-0"><p className="text-gold-dark text-xs uppercase">Présidence de l’Archevêque métropolitain</p><h2 className="font-serif text-2xl text-primary break-words">{data.term.president_name}</h2></div></section>
    <section className="space-y-3"><h2 className="font-serif text-3xl text-primary">Conseil presbytéral de l’Archidiocèse de Lomé</h2>{data.term.starts_on && <p className="text-gold-dark font-semibold">Mandat {data.term.starts_on.slice(0, 4)}–{data.term.ends_on?.slice(0, 4) ?? Number(data.term.starts_on.slice(0, 4)) + (data.term.duration_years ?? 0)}</p>}<p className="text-muted-foreground">Décret n° {data.term.decree ?? 'Non daté'}{data.term.starts_on ? ` du ${new Date(data.term.starts_on + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}` : ''}</p><p className="text-sm text-muted-foreground">Seules les structures confirmées sont présentées. Les membres sont présentés selon leur mode de désignation. Leurs ministères sont précisés d’après l’annuaire diocésain.</p>{data.pdf && <Button asChild variant="outline"><a href={data.pdf} target="_blank" rel="noopener noreferrer"><FileText className="w-4 h-4 mr-2"/>Décret officiel</a></Button>}</section>
    <div className="grid grid-cols-2 lg:grid-cols-5 border-y border-border py-4 gap-4">{data.categories.map(c => <div key={c.id}><span className="font-serif text-2xl text-gold-dark">{active.filter(m => m.category_id === c.id).length}</span><p className="text-sm text-primary">{categoryLabel(c.label)}</p></div>)}</div>
    <div className="grid sm:grid-cols-2 gap-3"><div className="relative"><Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground"/><Input aria-label="Rechercher dans le Conseil" className="pl-9" placeholder="Nom, ministère ou paroisse" value={q} onChange={e => setQ(e.target.value)}/></div><Select value={cat} onValueChange={setCat}><SelectTrigger aria-label="Catégorie du Conseil"><SelectValue/></SelectTrigger><SelectContent><SelectItem value="all">Toutes les catégories</SelectItem>{data.categories.map(c => <SelectItem key={c.id} value={c.id}>{categoryLabel(c.label)}</SelectItem>)}</SelectContent></Select><Select value={doy} onValueChange={setDoy}><SelectTrigger aria-label="Doyenné du Conseil"><SelectValue/></SelectTrigger><SelectContent><SelectItem value="all">Tous les doyennés</SelectItem>{deaneries.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}</SelectContent></Select><Select value={institution} onValueChange={setInstitution}><SelectTrigger aria-label="Structure du Conseil" className="[&>span]:truncate"><SelectValue/></SelectTrigger><SelectContent><SelectItem value="all">Toutes les paroisses et institutions</SelectItem>{institutions.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent></Select></div>
    <p className="text-sm text-muted-foreground">{filtered.length} membres</p>
    {!preview && (q || cat !== 'all' || doy !== 'all' || institution !== 'all') && <div className="flex flex-wrap justify-between items-center gap-2">
      <span role="status">{filtered.length} membre{filtered.length === 1 ? '' : 's'}</span>
      <Button variant="outline" onClick={() => {setQ(''); setCat('all'); setDoy('all'); setInstitution('all');}}>Effacer les filtres</Button>
    </div>}
    {data.categories.map(category => {
      const group = filtered.filter(m => m.category_id === category.id);
      if (!group.length) return null;
      return <section key={category.id} className="space-y-4"><div className="border-b border-gold-light pb-3"><h3 className="font-serif text-2xl text-primary">{categoryLabel(category.official_label)}</h3><p className="text-[11px] uppercase tracking-wider text-gold-dark">Catégorie de représentation au Conseil</p></div><div className="grid md:grid-cols-2 items-start gap-4">{group.map(m => {
        const offices = services.filter(s => s.participation_id === m.id);
        const parish = additions.find(s => s.participation_id === m.id);
        const attachments = memberStructures(structures, m.id);
        // La communauté déjà reprise dans le nom ou en tête de bloc n'est pas répétée.
        const showCongregation = !!m.congregation && !duplicatesText(attachments[0]?.label, m.congregation);
        return <article data-member-number={m.official_number} key={m.id} className="border border-border rounded-md bg-card p-5"><div className="flex gap-3 items-start"><span className="font-serif text-xl text-gold-dark w-7 shrink-0">{m.official_number}</span><div className="min-w-0"><h4 className="font-serif text-lg text-primary break-words">{m.official_name}</h4>{m.decree_function && <p className="text-sm mt-1">{m.decree_function}</p>}{showCongregation && <p className="text-xs text-muted-foreground mt-1">{m.congregation}</p>}</div></div>{parish && <div className="mt-4 ml-10 space-y-1 border border-gold-light/60 bg-ivory p-4">
          {m.decree_function !== parish.pastoral_role && <p className="text-sm font-medium">{parish.pastoral_role}</p>}
          <p className="text-xs text-muted-foreground">{parish.doyenne}</p>
          <a className="block font-serif text-base leading-snug text-primary hover:underline" href={'/paroisses/' + parish.slug}>{parish.label}</a>
        </div>}{attachments.length > 0 && <div className="mt-4 ml-10 space-y-2 border border-gold-light/60 bg-ivory p-4">{(preview || attachments.every(s => s.kind === 'institut')) && <p className="text-[11px] uppercase tracking-wider text-gold-dark">{preview ? attachmentGroupLabel(attachments) : 'Communauté religieuse'}</p>}<CouncilAttachments omitParishLabel={!preview} rows={structures} participationId={m.id} decreeFunction={m.decree_function}/></div>}{offices.length > 0 && <div className="mt-4 ml-10 border-l-2 border-gold-light pl-4">
          <a className="text-xs font-semibold text-primary underline underline-offset-4" href="/organisation/annuaire">Ministères 2026–2027</a>
          <ul className="mt-2 space-y-2">{offices.map(s => <li key={s.label} className="text-sm break-words">
            <strong className="font-medium">{s.pastoral_role}</strong> · {s.label}
            <span className="sr-only"> (Décret 249a, page {s.page})</span>
          </li>)}</ul>
        </div>}</article>;
      })}</div></section>;
    })}
    {!filtered.length && <p className="py-8 text-center text-muted-foreground">Aucun membre trouvé.</p>}
  </div>;
}
