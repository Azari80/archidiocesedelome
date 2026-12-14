import { normalizeCouncil, type CouncilMember, type CouncilStructure } from './conseil';

// Correspondances de l’annuaire 2026–2027, limitées au décret 341.
// Conserver les graphies du décret dans les titres et dans l’administration.
const variants: Record<string, string> = {
  'RP Denis Alain AHIANDZIPE': 'Denis-Alain AHIADZIPE',
  'RP Pierre AZIADOME': 'Pierre AZIADOMEY',
  'RP Désiré KPODAR': 'Désiré Arsène KPODAR Arsène Désiré KPODAR',
  'RP Sylvestre Eloge AGBELEKPO': 'Sylvestre Éloge AGBELEKPO-FIADZE',
  'RP Noël AKPABIE': 'Jean-Noël AKPABIE',
  'RP Germain SACHY': 'Germain Antoine SACHY',
  'TRP Gratien AKOUETE': 'Gratien Stanislas AKOUETE',
  'RP Alphonse MENSAH-DAKU': 'Alphonse Marie MENSAH-DAKU',
};

export const councilSearch = (value: string) =>
  normalizeCouncil(value).replace(/œ/g, 'oe').replace(/[^a-z0-9]+/g, ' ').trim();

export function matchesCouncil(text: string, name: string, query: string, current: boolean) {
  const words = councilSearch(text + ' ' + (current ? variants[name.trim()] ?? '' : ''));
  const term = councilSearch(query);
  // « doyenné » ne suffit pas à conférer le titre de doyen.
  if (/\bdoyen\b/.test(term) && !/\bdoyen\b/.test(words)) return false;
  return term.split(' ').every(word => words.includes(word));
}

export function publicRoles(rows: CouncilStructure[], members: CouncilMember[]) {
  return rows.map(row => {
    if (row.kind !== 'paroisse' || row.pastoral_role !== 'Curé' && row.pastoral_role !== 'Curé doyen') return row;
    const member = members.find(m => m.id === row.participation_id);
    if (member?.official_number === 5 && member.official_name === 'TRP Grégoire AGBALEVON' &&
      row.label === 'Paroisse Notre Dame sous la Croix / Agbalépédogan (SVD)')
      return { ...row, pastoral_role: 'Curé' };
    if (member?.official_number === 22 && member.official_name === 'RP Joseph DZOKPEY') {
      if (row.label === 'Paroisse Saint Boniface / Kovié') return { ...row, pastoral_role: 'Curé doyen' };
      if (row.label === 'Communauté Chrétienne Saint Jean-Baptiste / Tedo-Ananissimé')
        return { ...row, pastoral_role: 'Responsable de la communauté en qualité de curé de Kovié' };
    }
    return row;
  });
}
