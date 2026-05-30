import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

const SETTING_KEY = "photos_published";

/**
 * Indique si les photographies officielles de Mgr Gaglo doivent être affichées.
 * Lorsque la valeur est `false`, les pages affichent temporairement les armoiries
 * épiscopales à la place des photos. Réactivable depuis l'administration.
 */
export const usePhotosPublished = () => {
  const [published, setPublished] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancel = false;
    (async () => {
      const { data } = await (supabase as any)
        .from("site_settings")
        .select("bool_value")
        .eq("key", SETTING_KEY)
        .maybeSingle();
      if (!cancel) {
        setPublished(Boolean(data?.bool_value));
        setLoading(false);
      }
    })();
    return () => {
      cancel = true;
    };
  }, []);

  return { published, loading };
};
