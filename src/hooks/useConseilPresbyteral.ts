import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
export function useConseilPresbyteral(termId?: string, enabled=true) {
  return useQuery({queryKey:['conseil',termId ?? 'published'],enabled,staleTime:600000,refetchOnWindowFocus:false,queryFn:async()=>{
    let query=supabase.from('conseil_mandats').select('id,title,decree,starts_on,duration_years,ends_on,historical,status,president_name,resource_id,expected_counts,publication_authorized,created_at');
    query=termId ? query.eq('id',termId) : query.eq('status','published');
    const {data:terms,error}=await query; if(error) throw error;
    const term=terms?.[0]; if(!term) return null;
    const [members,categories,resource]=await Promise.all([
      supabase.from('conseil_participations').select('id,person_id,mandate_id,category_id,official_number,official_name,decree_function,congregation,status,ended_on,exit_reason,source,notes').eq('mandate_id',term.id).order('official_number'),
      supabase.from('conseil_categories').select('id,code,label,official_label,display_order').order('display_order'),
      term.resource_id ? supabase.from('resources').select('file_url').eq('id',term.resource_id).maybeSingle() : Promise.resolve({data:null,error:null}),
    ]);
    if(members.error) throw members.error; if(categories.error) throw categories.error;
    const ids=(members.data??[]).map(m=>m.id);
    const structures=ids.length ? await supabase.from('conseil_structures').select('id,participation_id,kind,label,pastoral_role,doyenne,parish_reference,doyenne_reference,source,verification,notes,created_at,rejected,validity_label').in('participation_id',ids).order('created_at') : {data:[],error:null};
    if(structures.error) throw structures.error;
    return {term,members:members.data??[],categories:categories.data??[],structures:structures.data??[],pdf:resource.data?.file_url};
  }});
}