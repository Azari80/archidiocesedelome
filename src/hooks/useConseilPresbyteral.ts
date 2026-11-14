import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import type { CouncilTerm, CouncilMember, CouncilStructure } from '@/lib/conseil';
export function useConseilPresbyteral(termId?: string, enabled=true) {
  return useQuery({queryKey:['conseil',termId ?? 'published'],enabled,staleTime:600000,refetchOnWindowFocus:false,queryFn:async()=>{
    const result=termId
      ? await supabase.from('conseil_mandats').select('id,title,decree,starts_on,duration_years,ends_on,historical,status,president_name,resource_id,expected_counts,publication_authorized,created_at').eq('id',termId)
      : await supabase.from('conseil_public_mandats').select('id,title,decree,starts_on,duration_years,ends_on,historical,status,president_name,resource_id,expected_counts');
    if(result.error) throw result.error;
    const terms: CouncilTerm[]=(result.data??[]).map(t=>({...t,publication_authorized:'publication_authorized' in t ? Boolean(t.publication_authorized) : false,created_at:'created_at' in t ? String(t.created_at) : ''} as CouncilTerm));
    const term=terms?.[0]; if(!term) return null;
    const [members,categories,resource]=await Promise.all([
      termId ? supabase.from('conseil_participations').select('id,person_id,mandate_id,category_id,official_number,official_name,decree_function,congregation,status,ended_on,exit_reason,source,notes').eq('mandate_id',term.id).order('official_number') : supabase.from('conseil_public_participations').select('id,mandate_id,category_id,official_number,official_name,decree_function,congregation,status').eq('mandate_id',term.id).order('official_number'),
      supabase.from('conseil_categories').select('id,code,label,official_label,display_order').order('display_order'),
      term.resource_id ? supabase.from('resources').select('file_url').eq('id',term.resource_id).maybeSingle() : Promise.resolve({data:null,error:null}),
    ]);
    if(members.error) throw members.error; if(categories.error) throw categories.error;
    const memberRows:CouncilMember[]=(members.data??[]).map(m=>({person_id:'',ended_on:null,exit_reason:null,source:'',notes:'',...m} as CouncilMember));
    const ids=memberRows.map(m=>m.id);
    const structures=ids.length ? (termId ? await supabase.from('conseil_structures').select('id,participation_id,kind,label,pastoral_role,doyenne,parish_reference,doyenne_reference,source,verification,notes,created_at,rejected,validity_label').in('participation_id',ids).order('created_at') : await supabase.from('conseil_public_structures').select('id,participation_id,kind,label,pastoral_role,doyenne,validity_label').in('participation_id',ids).order('id')) : {data:[],error:null};
    if(structures.error) throw structures.error;
    const structureRows:CouncilStructure[]=(structures.data??[]).map(s=>({parish_reference:null,doyenne_reference:null,source:'',verification:'verified',notes:'',created_at:'',rejected:false,...s} as CouncilStructure));
    return {term,members:memberRows,categories:categories.data??[],structures:structureRows,pdf:resource.data?.file_url};
  }});
}