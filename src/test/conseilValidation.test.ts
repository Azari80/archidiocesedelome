import { describe, expect, it } from 'vitest';
import { attachmentDecision, attachmentSource, validationRows } from '@/lib/conseilValidation';
import type { CouncilMember, CouncilStructure } from '@/lib/conseil';
import { verifiedStructures } from '@/lib/conseil';

describe('Validation documentaire du Conseil', () => {
  it('conserve un rejet sans le rendre public même si la proposition était vérifiée', () => {
    const rejected = { verification: 'verified', rejected: true } as CouncilStructure;
    expect(attachmentDecision(rejected)).toBe('Rejeté');
    expect(verifiedStructures([rejected])).toHaveLength(0);
  });
  it('ne confirme pas une affectation issue de la base paroissiale', () => {
    expect(attachmentDecision({ verification: 'site_recorded' } as CouncilStructure)).toBe('À confirmer');
  });
  it('réserve Confirmé aux rattachements vérifiés', () => {
    expect(attachmentDecision({ verification: 'verified' } as CouncilStructure)).toBe('Confirmé');
    expect(attachmentDecision({ verification: 'to_verify' } as CouncilStructure)).toBe('À confirmer');
  });
  it('signale une absence de rattachement sans inventer de représentation', () => {
    expect(attachmentDecision()).toBe('Non renseigné');
  });
  it('distingue les trois provenances documentaires', () => {
    expect(attachmentSource('paroisse_clergy 123')).toBe('Base paroissiale');
    expect(attachmentSource('src/data/diocese.ts:45')).toBe('Anciennes pages statiques');
    expect(attachmentSource('Décret 341/2026/IJKAG')).toBe('Décret');
  });
  it('conserve chaque membre et chaque rattachement dans l’ordre officiel sans modifier les identités', () => {
    const members = [{ id: 'b', person_id: 'person-b', official_number: 2 }, { id: 'a', person_id: 'person-a', official_number: 1 }] as CouncilMember[];
    const structures = [{ id: 's1', participation_id: 'a', verification: 'to_verify', source: 'src/data/diocese.ts' }, { id: 's2', participation_id: 'a', verification: 'site_recorded', source: 'paroisse_clergy' }] as CouncilStructure[];
    const rows = validationRows(members, structures, []);
    expect(rows.map(r => r.member.official_number)).toEqual([1, 1, 2]);
    expect(rows.map(r => r.member.person_id)).toEqual(['person-a', 'person-a', 'person-b']);
    expect(rows[2].decision).toBe('Non renseigné');
    expect(members.map(m => m.official_number)).toEqual([2, 1]);
  });
});