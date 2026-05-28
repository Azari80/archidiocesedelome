import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export type GalleryPhoto = {
  id: string;
  album: string;
  title: string | null;
  caption: string | null;
  image_url: string;
  display_order: number;
  status: string;
  created_at: string;
};

export const useGalleryPhotos = (album = "journee-historique") => {
  const [photos, setPhotos] = useState<GalleryPhoto[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancel = false;
    (async () => {
      const { data } = await (supabase as any)
        .from("gallery_photos")
        .select("*")
        .eq("album", album)
        .eq("status", "published")
        .order("display_order", { ascending: true })
        .order("created_at", { ascending: true });
      if (!cancel) {
        setPhotos((data as GalleryPhoto[]) ?? []);
        setLoading(false);
      }
    })();
    return () => { cancel = true; };
  }, [album]);

  return { photos, loading };
};
