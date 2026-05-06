import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export type LiveStream = {
  id: string;
  title: string;
  description?: string;
  youtubeUrl: string;
  youtubeVideoId?: string;
  scheduledAt: Date;
  status: "upcoming" | "live" | "ended";
  thumbnailUrl?: string;
};

const FALLBACK: LiveStream = {
  id: "fb-live",
  title: "Célébrations en direct — Cathédrale de Lomé",
  youtubeUrl: "https://www.youtube.com/live/2E_v3-w4dE8?si=ONkxJeOkdUQV61Pc",
  youtubeVideoId: "2E_v3-w4dE8",
  scheduledAt: new Date(),
  status: "live",
};

const extractVideoId = (url: string): string | undefined => {
  const m = url.match(/(?:v=|\/live\/|youtu\.be\/|\/embed\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : undefined;
};

export const useCurrentLive = () => {
  const [live, setLive] = useState<LiveStream>(FALLBACK);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { data } = await supabase
        .from("live_streams")
        .select("*")
        .in("status", ["live", "upcoming"])
        .order("scheduled_at", { ascending: true })
        .limit(1);

      if (cancelled) return;
      if (data && data.length > 0) {
        const row: any = data[0];
        setLive({
          id: row.id,
          title: row.title,
          description: row.description ?? undefined,
          youtubeUrl: row.youtube_url,
          youtubeVideoId: row.youtube_video_id ?? extractVideoId(row.youtube_url),
          scheduledAt: new Date(row.scheduled_at),
          status: row.status,
          thumbnailUrl: row.thumbnail_url ?? undefined,
        });
      }
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return { live, loading };
};
