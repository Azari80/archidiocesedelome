import type { CouncilCategory, CouncilMember, CouncilStructure } from './conseil';

export type ValidationDecision = 'Confirmé' | 'À confirmer' | 'Non renseigné' | 'Rejeté';
export function attachmentDecision(structure?: CouncilStructure): ValidationDecision {
  if (!structure) return 'Non renseigné';
  if (structure.rejected) return 'Rejeté';
  return structure.verification === 'verified' ? 'Confirmé' : 'À confirmer';
}
export function attachmentSource(source: string) {
  if (/paroisse_clergy|base paroissiale/i.test(source)) return 'Base paroissiale';
  if (/src\/|statique/i.test(source)) return 'Anciennes pages statiques';
  if (/décret|decret/i.test(source)) return 'Décret';
  return 'Autre source — à examiner';
}
export function validationRows(members: CouncilMember[], structures: CouncilStructure[], categories: CouncilCategory[]) {
  return [...members].sort((a, b) => a.official_number - b.official_number).flatMap(member => {
    const attachments = structures.filter(s => s.participation_id === member.id);
    return (attachments.length ? attachments : [undefined]).map(structure => ({
      member,
      category: categories.find(c => c.id === member.category_id),
      structure,
      decision: attachmentDecision(structure),
      sourceLabel: structure ? attachmentSource(structure.source) : 'Aucune source de rattachement',
    }));
  });
}