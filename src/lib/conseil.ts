import type { Database } from '@/integrations/supabase/types';
type Row<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Row'];
export type CouncilTerm = Row<'conseil_mandats'>;
export type CouncilMember = Row<'conseil_participations'>;
export type CouncilStructure = Row<'conseil_structures'>;
export type CouncilCategory = Row<'conseil_categories'>;
export const normalizeCouncil = (v: string) => v.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
export function validateComposition(members: { person_id: string; number: number; category: string }[], expected: Record<string, number>) {
  const errors: string[] = [];
  const total = Object.values(expected).reduce((a,b) => a+b,0);
  if(members.length !== total) errors.push(`Effectif attendu : ${total}`);
  if(new Set(members.map(m=>m.person_id)).size !== members.length) errors.push('Identité en double');
  if(new Set(members.map(m=>m.number)).size !== members.length || members.some(m=>m.number<1 || m.number>total)) errors.push('Numérotation incorrecte');
  for(const [code,count] of Object.entries(expected)) if(members.filter(m=>m.category===code).length!==count) errors.push(`Répartition incorrecte : ${code}`);
  return errors;
}
export const verifiedStructures = (rows: CouncilStructure[]) => rows.filter(s=>s.verification==='verified' && !s.rejected);