import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
export function useCouncilReferences() {
  return useQuery({ queryKey: ['council-references'], staleTime: 600000, queryFn: async () => {
    const [parishes, deaneries] = await Promise.all([
      supabase.from('paroisses').select('id,name,doyenne_id').order('name'),
      supabase.from('doyennes').select('id,name,display_order').order('display_order'),
    ]);
    if (parishes.error) throw parishes.error;
    if (deaneries.error) throw deaneries.error;
    return { parishes: parishes.data, deaneries: deaneries.data };
  }});
}