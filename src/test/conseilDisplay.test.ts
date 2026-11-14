import { describe, it, expect } from 'vitest';
import type { CouncilStructure } from '@/lib/conseil';
import { verifiedStructures } from '@/lib/conseil';
import {
  attachmentGroupLabel,
  attachmentStatus,
  duplicatesText,
  memberStructures,
  pastoralRoleLabel,
  structureKindLabel,
} from '@/lib/conseilDisplay';

const row = (over: Partial<CouncilStructure>): CouncilStructure => ({
  id: over.id ?? Math.random().toString(36).slice(2),
  participation_id: over.participation_id ?? 'p1',
  kind: over.kind ?? 'paroisse',
  label: over.label ?? 'Structure',
  pastoral_role: over.pastoral_role ?? null,
  doyenne: over.doyenne ?? null,
  parish_reference: over.parish_reference ?? null,
  doyenne_reference: over.doyenne_reference ?? null,
  source: over.source ?? 'Décret n° 341/2026/IJKAG',
  verification: over.verification ?? 'verified',
  notes: over.notes ?? '',
  created_at: over.created_at ?? '2026-11-12T12:00:00Z',
  rejected: over.rejected ?? false,
  validity_label: over.validity_label ?? null,
});

describe('Conseil — affichage des rattachements', () => {
  it('place le rattachement pastoral devant l’école, l’œuvre, le service et la communauté', () => {
    const rows = [
      row({ id: 'i', kind: 'institut', label: 'SMA' }),
      row({ id: 'r', kind: 'responsabilite', label: 'Chancellerie' }),
      row({ id: 'o', kind: 'oeuvre', label: 'Aumônerie de la J.E.C.' }),
      row({ id: 'e', kind: 'ecole', label: 'Collège Saint Joseph' }),
      row({ id: 'p', kind: 'paroisse', label: 'Paroisse Saints Martyrs de l’Uganda / Tokoin' }),
    ];
    expect(memberStructures(rows, 'p1').map(s => s.id)).toEqual(['p', 'e', 'o', 'r', 'i']);
  });

  it('montre d’abord le rattachement confirmé, la proposition restant consultable ensuite', () => {
    const rows = [
      row({ id: 'prop', kind: 'paroisse', label: 'Paroisse Christ-Roi / Adétikopé', verification: 'site_recorded' }),
      row({ id: 'attest', kind: 'responsabilite', label: 'Économat diocésain', verification: 'verified' }),
    ];
    const ordered = memberStructures(rows, 'p1');
    expect(ordered.map(s => s.id)).toEqual(['attest', 'prop']);
    expect(attachmentStatus(ordered[0])).toBe('Confirmé');
    expect(attachmentStatus(ordered[1])).toBe('À confirmer');
  });

  it('ne montre aucun rattachement public quand seule une proposition existe', () => {
    const rows = [
      row({ id: 'a', verification: 'to_verify', label: 'Petit Séminaire Saint Pie X / Agoè-Nyivé' }),
      row({ id: 'b', verification: 'site_recorded', label: 'Paroisse Notre Dame de la Rédemption / Bè-Klikamé' }),
      row({ id: 'c', verification: 'verified', rejected: true, label: 'Rattachement rejeté' }),
    ];
    expect(verifiedStructures(rows)).toHaveLength(0);
    expect(verifiedStructures(rows).filter(s => s.participation_id === 'p1')).toHaveLength(0);
  });

  it('rend les fonctions lisibles sans en inventer', () => {
    expect(pastoralRoleLabel('cure')).toBe('Curé');
    expect(pastoralRoleLabel('curé doyen')).toBe('Curé doyen');
    expect(pastoralRoleLabel('Administrateur')).toBe('Administrateur');
    expect(pastoralRoleLabel(null)).toBe('');
    expect(pastoralRoleLabel('   ')).toBe('');
  });

  it('distingue confirmé, proposition et rejet', () => {
    expect(attachmentStatus(row({ verification: 'verified' }))).toBe('Confirmé');
    expect(attachmentStatus(row({ verification: 'site_recorded' }))).toBe('À confirmer');
    expect(attachmentStatus(row({ verification: 'verified', rejected: true }))).toBe('Rejeté');
  });

  it('nomme chaque nature de rattachement en français', () => {
    expect(structureKindLabel('paroisse')).toBe('Rattachement pastoral');
    expect(structureKindLabel('ecole')).toBe("Établissement d'enseignement");
    expect(structureKindLabel('oeuvre')).toBe('Œuvre ou aumônerie');
    expect(structureKindLabel('responsabilite')).toBe('Service diocésain');
    expect(structureKindLabel('institut')).toBe('Communauté religieuse');
    expect(structureKindLabel('inconnu')).toBe('Rattachement');
  });

  it('reserve le titre « Communauté religieuse attestée » aux membres sans autre structure', () => {
    const onlyInstitute = [row({ kind: 'institut', label: 'Jésuite' })];
    const mixed = [row({ kind: 'institut', label: 'SVD' }), row({ kind: 'paroisse', label: 'Paroisse Marie Theotokos / Agoè-Nyivé (SVD)' })];
    expect(attachmentGroupLabel(onlyInstitute)).toBe('Communauté religieuse attestée');
    expect(attachmentGroupLabel(mixed)).toBe('Affectation attestée');
    expect(attachmentGroupLabel([])).toBe('Affectation attestée');
  });

  it('reconnait un libellé déjà dit, accents et casse confondus', () => {
    expect(duplicatesText('Économe', 'Econome')).toBe(true);
    expect(duplicatesText('Chancelier', 'Chancelier')).toBe(true);
    expect(duplicatesText('Jésuite', 'Jésuite')).toBe(true);
    expect(duplicatesText('Curé', 'Vicaire Général')).toBe(false);
    expect(duplicatesText('Administrateur', null)).toBe(false);
    expect(duplicatesText('', 'Administrateur')).toBe(false);
  });
});
