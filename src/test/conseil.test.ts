import {describe,it,expect} from 'vitest';
import fixture from '@/lib/conseil.fixture.json';
import {validateComposition,verifiedStructures} from '@/lib/conseil';
const expected={droit:22,paroisses:10,ecoles:6,oeuvres:6,designes:6};
const members=fixture.members.map(m=>({...m,number:m.number}));
describe('Conseil — règles officielles',()=>{
 it('contient exactement 50 participations',()=>{expect(members).toHaveLength(50);expect(validateComposition(members.slice(1),expected)).toContain('Effectif attendu : 50');});
 it('conserve 50 numéros uniques de 1 à 50',()=>{expect(members.map(m=>m.number)).toEqual(Array.from({length:50},(_,i)=>i+1));expect(validateComposition([...members.slice(1),members[1]],expected)).toContain('Numérotation incorrecte');});
 it.each(Object.entries(expected))('respecte la catégorie %s et son effectif %i',(category,count)=>{expect(members.filter(m=>m.category===category)).toHaveLength(count);});
 it('conserve les 29 identités historiques',()=>{expect(fixture.historical).toHaveLength(29);});
 it('réutilise les 17 identités reconduites et conserve les 12 absents',()=>{const ids=new Set(members.map(m=>m.person_id));expect(fixture.historical.filter(p=>ids.has(p.person_id))).toHaveLength(17);expect(fixture.historical.filter(p=>!ids.has(p.person_id))).toHaveLength(12);});
 it('conserve les sept rapprochements validés',()=>{expect(fixture.confirmed_aliases).toHaveLength(7);for(const alias of fixture.confirmed_aliases)expect(members.find(m=>m.name===alias.official)?.person_id).toBe(alias.person_id);});
 it('rejette une identité en double',()=>{expect(validateComposition(members.map((m,i)=>i===1?{...m,person_id:members[0].person_id}:m),expected)).toContain('Identité en double');});
 it('n’inclut pas le président dans les 50',()=>{expect(members.some(m=>m.name.includes('GAGLO'))).toBe(false);});
 it('cache les rattachements non vérifiés',()=>{expect(verifiedStructures([{verification:'site_recorded'},{verification:'to_verify'},{verification:'verified'}] as Parameters<typeof verifiedStructures>[0])).toHaveLength(1);});
});