import type { Database } from "@/integrations/supabase/types";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export type AppEvent = {
  id: string;
  title: string;
  description: string;
  location: string;
  startDate: Date;
  endDate?: Date;
  eventType: string;
  imageUrl?: string;
  galleryImages: string[];
  pdfUrl?: string;
  externalUrl?: string;
  featured: boolean;
  displayOrder: number;
  // Display helpers
  date: string;   // day number "31"
  month: string;  // "Mar"
  time: string;
  fullDate: string;
};

const monthsShort = ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Août", "Sep", "Oct", "Nov", "Déc"];

const formatTime = (d: Date) =>
  d.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }).replace(":", "h");

const formatFullDate = (start: Date, end?: Date | null) => {
  const opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "long", year: "numeric" };
  if (!end) return start.toLocaleDateString("fr-FR", opts);
  const sameDay = start.toDateString() === end.toDateString();
  if (sameDay) return start.toLocaleDateString("fr-FR", opts);
  return `${start.toLocaleDateString("fr-FR", { day: "numeric", month: "long" })} — ${end.toLocaleDateString("fr-FR", opts)}`;
};

type EventRow = Database["public"]["Tables"]["events"]["Row"];
type EventSummary = Pick<EventRow, "id" | "title" | "start_date"> & Partial<EventRow>;

export const mapEvent = (e: EventSummary): AppEvent => {
  const start = new Date(e.start_date);
  const end = e.end_date ? new Date(e.end_date) : undefined;
  return {
    id: e.id,
    title: e.title,
    description: e.description ?? "",
    location: e.location ?? "",
    startDate: start,
    endDate: end,
    eventType: e.event_type ?? "Événement",
    imageUrl: e.image_url ?? undefined,
    galleryImages: Array.isArray(e.gallery_images) ? e.gallery_images : [],
    pdfUrl: e.pdf_url ?? undefined,
    externalUrl: e.external_url ?? undefined,
    featured: e.featured ?? false,
    displayOrder: e.display_order ?? 0,
    date: String(start.getDate()),
    month: monthsShort[start.getMonth()],
    time:
      end && end.toDateString() !== start.toDateString()
        ? `Du ${start.toLocaleDateString("fr-FR", { day: "numeric", month: "long" })} au ${end.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}`
        : formatTime(start),
    fullDate: formatFullDate(start, end),
  };
};

export const useEvents = (limit = 6, enabled = true) => {
  const [events, setEvents] = useState<AppEvent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    (async () => {
      const nowIso = new Date().toISOString();
      const { data, error } = await supabase
        .from("events")
        .select("id,title,description,location,start_date,end_date,event_type,image_url,featured,display_order")
        .eq("status", "published")
        .or(`publish_at.is.null,publish_at.lte.${nowIso}`)
        .gte("start_date", nowIso)
        .order("featured", { ascending: false })
        .order("display_order", { ascending: true })
        .order("start_date", { ascending: true })
        .limit(limit);

      if (cancelled) return;
      if (!error && data && data.length > 0) {
        setEvents(data.map(mapEvent));
      }
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [limit, enabled]);

  return { events, loading };
};

export const useEvent = (id?: string) => {
  const [event, setEvent] = useState<AppEvent | null>(null);
  const [similar, setSimilar] = useState<AppEvent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    (async () => {
      setLoading(true);
      const { data, error } = await supabase.from("events").select("*").eq("id", id).maybeSingle();
      if (cancelled) return;
      if (error || !data) {
        setEvent(null);
        setLoading(false);
        return;
      }
      const mapped = mapEvent(data);
      setEvent(mapped);

      const { data: sim } = await supabase
        .from("events")
        .select("*")
        .eq("status", "published")
        .neq("id", id)
        .eq("event_type", data.event_type ?? "")
        .order("start_date", { ascending: true })
        .limit(3);
      if (!cancelled) setSimilar((sim ?? []).map(mapEvent));
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [id]);

  return { event, similar, loading };
};
