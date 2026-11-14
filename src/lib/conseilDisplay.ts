import { normalizeCouncil, type CouncilStructure } from './conseil';

export type AttachmentStatus = 'Confirmé' | 'À confirmer' | 'Rejeté';

// Ordre de priorité d'affichage demandé : doyenné et paroisse d'abord, puis
// établissement d'enseignement, œuvre ou aumônerie, service diocésain ou
// communauté religieuse.
const kindRank: Record<string, number> = {
  paroisse: 0,
  ecole: 1,
  oeuvre: 2,
  responsabilite: 3,
  institut: 4,
  representation: 5,
};

const kindNames: Record<string, string> = {
  paroisse: 'Rattachement pastoral',
  ecole: "Établissement d'enseignement",
  oeuvre: 'Œuvre ou aumônerie',
  responsabilite: 'Service diocésain',
  institut: 'Communauté religieuse',
  representation: 'Représentation attestée',
};

export const structureKindLabel = (kind: string) => kindNames[kind] ?? 'Rattachement';

export const attachmentStatus = (structure: CouncilStructure): AttachmentStatus =>
  structure.rejected ? 'Rejeté' : structure.verification === 'verified' ? 'Confirmé' : 'À confirmer';

// Les reprises de la base paroissiale stockent parfois la fonction en minuscules
// ou sans accent : on la rend lisible sans inventer de titre.
export const pastoralRoleLabel = (role?: string | null) => {
  const value = (role ?? '').trim();
  if (!value) return '';
  if (value.toLowerCase() === 'cure') return 'Curé';
  return value.charAt(0).toUpperCase() + value.slice(1);
};

// Rattachements d'un membre : le confirmé passe devant la proposition, puis
// priorité à la paroisse, à l'école, à l'œuvre, au service ou à la communauté.
export const memberStructures = (rows: CouncilStructure[], participationId: string) =>
  rows
    .filter(s => s.participation_id === participationId)
    .sort(
      (a, b) =>
        Number(attachmentStatus(a) !== 'Confirmé') - Number(attachmentStatus(b) !== 'Confirmé') ||
        (kindRank[a.kind] ?? 9) - (kindRank[b.kind] ?? 9) ||
        a.label.localeCompare(b.label, 'fr'),
    );

export const attachmentGroupLabel = (rows: CouncilStructure[]) =>
  rows.length && rows.every(s => s.kind === 'institut')
    ? 'Communauté religieuse attestée'
    : 'Affectation attestée';

// Deux libellés identiques (accents et casse ignorés) ne sont pas répétés deux fois.
export const duplicatesText = (a?: string | null, b?: string | null) => {
  const first = normalizeCouncil((a ?? '').trim());
  const second = normalizeCouncil((b ?? '').trim());
  return !!first && !!second && first === second;
};
