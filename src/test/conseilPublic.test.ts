import { expect, it } from 'vitest';
import { matchesCouncil, publicRoles } from '@/lib/conseilPublic';
import type { CouncilMember, CouncilStructure } from '@/lib/conseil';

it('retrouve les variantes du mandat en cours sans renommer le membre', () => {
  expect(matchesCouncil('RP Denis Alain AHIANDZIPE', 'RP Denis Alain AHIANDZIPE', 'Denis-Alain AHIADZIPE', true)).toBe(true);
  const name = 'RP Pierre AZIADOME';
  expect(matchesCouncil(name, name, 'aziadomey', true)).toBe(true);
  expect(matchesCouncil(name, name, 'aziadomey', false)).toBe(false);
  expect(matchesCouncil('RP Noël AKPABIE', 'RP Noël AKPABIE', 'Jean Noel Akpabie', true)).toBe(true);
});

it('distingue le titre de doyen du nom du doyenné', () => {
  expect(matchesCouncil('Curé Doyenné VI Klikamé', '', 'curé doyen klikame', true)).toBe(false);
  expect(matchesCouncil('Curé doyen Doyenné VI Klikamé', '', 'curé doyen klikame', true)).toBe(true);
});

it('corrige seulement le poste identifié sans modifier la source', () => {
  const member = {id:'5',official_number:5,official_name:'TRP Grégoire AGBALEVON'} as CouncilMember;
  const row = {participation_id:'5',kind:'paroisse',pastoral_role:'Curé doyen',
    label:'Paroisse Notre Dame sous la Croix / Agbalépédogan (SVD)'} as CouncilStructure;
  expect(publicRoles([row],[member])[0].pastoral_role).toBe('Curé');
  expect(row.pastoral_role).toBe('Curé doyen');
  expect(publicRoles([row],[{...member, official_number:7}])[0]).toBe(row);
});
