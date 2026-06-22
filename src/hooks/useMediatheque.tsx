import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

/* ------------------------------------------------------------------ */
/* Vidéos (table `media`, media_type = video)                          */
/* ------------------------------------------------------------------ */

export type MediaVideo = {
  id: string;
  title: string;
  description: string | null;
  url: string;
  thumbnail_url: string | null;
  category: string | null;
  created_at: string;
};

export const useVideos = () => {
  const [videos, setVideos] = useState<MediaVideo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancel = false;
    (async () => {
      const { data } = await (supabase as any)
        .from("media")
        .select("*")
        .eq("media_type", "video")
        .eq("status", "published")
        .order("created_at", { ascending: false });
      if (!cancel) {
        setVideos((data as MediaVideo[]) ?? []);
        setLoading(false);
      }
    })();
    return () => {
      cancel = true;
    };
  }, []);

  return { videos, loading };
};

/* ------------------------------------------------------------------ */
/* Documents (table `resources`)                                       */
/* ------------------------------------------------------------------ */

export type DocItem = {
  id: string;
  category: string;
  icon: string | null;
  title: string;
  description: string | null;
  file_url: string;
  format: string | null;
  sort_order: number;
  created_at: string;
};

export const useDocuments = () => {
  const [documents, setDocuments] = useState<DocItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancel = false;
    (async () => {
      const { data } = await (supabase as any)
        .from("resources")
        .select("*")
        .eq("status", "published")
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false });
      if (!cancel) {
        setDocuments((data as DocItem[]) ?? []);
        setLoading(false);
      }
    })();
    return () => {
      cancel = true;
    };
  }, []);

  return { documents, loading };
};

/* ------------------------------------------------------------------ */
/* Galerie photos groupées par album (table `gallery_photos`)          */
/* ------------------------------------------------------------------ */

export type GalleryPhoto = {
  id: string;
  album: string;
  title: string | null;
  caption: string | null;
  image_url: string;
  display_order: number;
  created_at: string;
};

export type GalleryAlbum = {
  album: string;
  label: string;
  cover: string;
  count: number;
  date: string;
  photos: GalleryPhoto[];
};

/** Transforme un slug d'album en libellé lisible. */
export const prettifyAlbum = (slug: string) =>
  slug
    .replace(/[-_]+/g, " ")
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());

export const useGalleryAlbums = () => {
  const [albums, setAlbums] = useState<GalleryAlbum[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancel = false;
    (async () => {
      const { data } = await (supabase as any)
        .from("gallery_photos")
        .select("*")
        .eq("status", "published")
        .order("display_order", { ascending: true })
        .order("created_at", { ascending: true });
      const photos = (data as GalleryPhoto[]) ?? [];

      const map = new Map<string, GalleryPhoto[]>();
      for (const p of photos) {
        const arr = map.get(p.album) ?? [];
        arr.push(p);
        map.set(p.album, arr);
      }

      const list: GalleryAlbum[] = Array.from(map.entries()).map(([album, ps]) => ({
        album,
        label: prettifyAlbum(album),
        cover: ps[0]?.image_url ?? "",
        count: ps.length,
        date: ps.reduce(
          (latest, p) => (p.created_at > latest ? p.created_at : latest),
          ps[0]?.created_at ?? "",
        ),
        photos: ps,
      }));

      // Albums les plus récents en premier
      list.sort((a, b) => b.date.localeCompare(a.date));

      if (!cancel) {
        setAlbums(list);
        setLoading(false);
      }
    })();
    return () => {
      cancel = true;
    };
  }, []);

  return { albums, loading };
};
