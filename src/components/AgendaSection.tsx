import { useNearViewport } from "@/hooks/useNearViewport";
import { CalendarDays, CalendarPlus, Clock, MapPin, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useEvents, type AppEvent } from "@/hooks/useEvents";

const typeColors: Record<string, string> = {
  Liturgie: "bg-gold/10 text-gold-dark",
  "Événement majeur": "bg-gold/20 text-gold-dark",
  Rassemblement: "bg-gold/10 text-gold-dark",
};

const toGCalDate = (d: Date) =>
  d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

const AgendaSection = () => {
  const { ref, ready } = useNearViewport<HTMLElement>();
  const { events, loading } = useEvents(6, ready);

  const addToCalendar = (event: AppEvent) => {
    const start = toGCalDate(event.startDate);
    const end = toGCalDate(event.endDate ?? new Date(event.startDate.getTime() + 60 * 60 * 1000));
    const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(event.title)}&details=${encodeURIComponent(event.description)}&location=${encodeURIComponent(event.location)}&dates=${start}/${end}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section ref={ref} className="py-16 md:py-24 px-4 bg-ivory" id="agenda">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="w-16 h-0.5 gold-gradient mx-auto mb-6" />
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-3">
            <CalendarDays className="w-6 h-6 inline-block mr-2 text-gold-dark -mt-1" />
            Agenda de l'Archidiocèse
          </h2>
          <p className="text-muted-foreground text-sm">Événements et célébrations à venir</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {!loading && !events.length && <p className="col-span-full text-center">Aucun prochain rendez-vous à afficher.</p>}
          {events.map((ev) => {
            const isReal = !ev.id.startsWith("fb-");
            return (
              <article
                key={ev.id}
                className="group flex flex-col sm:flex-row overflow-hidden rounded-2xl bg-card border border-border shadow-sm hover:shadow-xl transition-all duration-300"
              >
                {/* Image */}
                <div className="relative sm:w-44 lg:w-48 shrink-0 h-44 sm:h-auto overflow-hidden bg-navy-dark">
                  {ev.imageUrl ? (
                    <img
                      src={ev.imageUrl}
                      alt={ev.title}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      style={{ objectPosition: "center center" }}
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-navy to-navy-dark" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/60 to-transparent sm:bg-gradient-to-r" />
                  {/* Date badge */}
                  <div className="absolute top-3 left-3 w-14 h-14 rounded-xl gold-gradient flex flex-col items-center justify-center text-navy-dark shadow-md">
                    <span className="text-lg font-bold leading-none">{ev.date}</span>
                    <span className="text-[9px] font-semibold uppercase tracking-wider">{ev.month}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0 p-5 flex flex-col">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${typeColors[ev.eventType] || "bg-muted text-muted-foreground"}`}
                    >
                      {ev.eventType}
                    </span>
                    <span className="text-[11px] text-muted-foreground font-medium">{ev.fullDate}</span>
                  </div>

                  <h3 className="font-serif font-semibold text-foreground text-base leading-snug mb-2 line-clamp-2">
                    {ev.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-3 line-clamp-2 text-left">
                    {ev.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-muted-foreground text-xs mb-4">
                    {ev.location && (
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-gold-dark" /> {ev.location}
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-gold-dark" /> {ev.time}
                    </span>
                  </div>

                  <div className="mt-auto flex items-center gap-2">
                    {isReal ? (
                      <Link
                        to={`/agenda/${ev.id}`}
                        className="inline-flex items-center justify-center gap-1.5 flex-1 sm:flex-none px-4 py-2 rounded-lg bg-navy text-primary-foreground text-xs font-semibold hover:bg-navy-dark transition-colors"
                      >
                        Voir l'événement <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-muted text-muted-foreground text-xs font-semibold">
                        À venir
                      </span>
                    )}
                    <button
                      onClick={() => addToCalendar(ev)}
                      className="shrink-0 p-2 rounded-lg border border-border hover:bg-gold/10 transition-colors"
                      title="Ajouter à mon agenda"
                      aria-label="Ajouter à mon agenda"
                    >
                      <CalendarPlus className="w-4 h-4 text-gold-dark" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AgendaSection;
