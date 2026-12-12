import { useParams, Link } from "react-router-dom";
import { ArrowLeft, CalendarPlus, Clock, MapPin, Download, ExternalLink, Tag, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import ShareButtons from "@/components/ShareButtons";
import { useEvent, type AppEvent } from "@/hooks/useEvents";
import NotFound from "./NotFound";

const toGCalDate = (d: Date) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

const addToCalendar = (event: AppEvent) => {
  const start = toGCalDate(event.startDate);
  const end = toGCalDate(event.endDate ?? new Date(event.startDate.getTime() + 60 * 60 * 1000));
  const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(event.title)}&details=${encodeURIComponent(event.description)}&location=${encodeURIComponent(event.location)}&dates=${start}/${end}`;
  window.open(url, "_blank", "noopener,noreferrer");
};

const EventPage = () => {
  const { id } = useParams<{ id: string }>();
  const { event, similar, loading } = useEvent(id);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Chargement…</p>
      </div>
    );
  }

  if (!event) return <NotFound />;

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title={`${event.title} — Agenda de l'Archidiocèse de Lomé`}
        description={event.description || event.title}
        type="article"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Event",
          name: event.title,
          startDate: event.startDate.toISOString(),
          endDate: event.endDate?.toISOString(),
          location: { "@type": "Place", name: event.location },
          description: event.description || undefined,
          image: event.imageUrl ? [event.imageUrl] : undefined,
        }}
      />
      <Navbar />

      {/* Bannière */}
      <section className="relative pt-28 md:pt-32 lg:pt-36">
        <div className="relative h-[55vh] min-h-[360px] overflow-hidden bg-navy-dark">
          {event.imageUrl ? (
            <img
              src={event.imageUrl}
              alt={event.title}
              loading="eager"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover"
              style={{ objectPosition: "center center" }}
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-navy to-navy-dark" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/50 to-navy-dark/20" />
          <div className="absolute inset-0 flex items-end">
            <div className="max-w-4xl mx-auto px-4 sm:px-8 pb-10 md:pb-16 w-full">
              <Link
                to="/#agenda"
                className="inline-flex items-center gap-2 text-gold-light hover:text-gold text-sm mb-5"
              >
                <ArrowLeft className="w-4 h-4" /> Agenda
              </Link>
              <span className="inline-flex items-center gap-1.5 mb-4 px-3 py-1 rounded-full border border-gold-light/40 bg-gold/10 text-gold-light text-xs font-semibold tracking-[0.2em] uppercase">
                <Tag className="w-3 h-3" /> {event.eventType}
              </span>
              <h1 className="text-3xl md:text-5xl font-serif font-bold text-primary-foreground leading-tight">
                {event.title}
              </h1>
            </div>
          </div>
        </div>
      </section>

      {/* Corps */}
      <section className="py-12 md:py-16 px-4 bg-ivory">
        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8">
          {/* Détails */}
          <aside className="md:col-span-1 space-y-4">
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="flex items-start gap-3">
                <CalendarPlus className="w-5 h-5 text-gold-dark shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Date</p>
                  <p className="text-sm text-foreground font-medium">{event.fullDate}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-gold-dark shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Heure</p>
                  <p className="text-sm text-foreground font-medium">{event.time}</p>
                </div>
              </div>
              {event.location && (
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gold-dark shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Lieu</p>
                    <p className="text-sm text-foreground font-medium">{event.location}</p>
                  </div>
                </div>
              )}
              <button
                onClick={() => addToCalendar(event)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg gold-gradient text-navy-dark font-semibold text-sm hover:opacity-90 transition-opacity"
              >
                <CalendarPlus className="w-4 h-4" /> Ajouter au calendrier
              </button>
              {event.pdfUrl && (
                <a
                  href={event.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-border bg-card text-foreground font-semibold text-sm hover:bg-gold/10 transition-colors"
                >
                  <Download className="w-4 h-4 text-gold-dark" /> Affiche (PDF)
                </a>
              )}
              {event.externalUrl && (
                <a
                  href={event.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-border bg-card text-foreground font-semibold text-sm hover:bg-gold/10 transition-colors"
                >
                  <ExternalLink className="w-4 h-4 text-gold-dark" /> En savoir plus
                </a>
              )}
            </div>
          </aside>

          {/* Description + galerie */}
          <div className="md:col-span-2 space-y-8">
            {event.description && (
              <div className="prose-justify">
                {event.description.split(/\n+/).map((para, i) => (
                  <p key={i} className="text-foreground/90 leading-relaxed mb-4">
                    {para}
                  </p>
                ))}
              </div>
            )}

            {event.galleryImages.length > 0 && (
              <div>
                <h2 className="text-xl font-serif font-bold text-foreground mb-4">Galerie</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {event.galleryImages.map((src, i) => (
                    <a
                      key={i}
                      href={src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative aspect-square overflow-hidden rounded-lg border border-border group"
                    >
                      <img
                        src={src}
                        alt={`${event.title} — photo ${i + 1}`}
                        loading="lazy" decoding="async"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </a>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-6 border-t border-border">
              <ShareButtons title={event.title} />
            </div>
          </div>
        </div>
      </section>

      {/* Événements similaires */}
      {similar.length > 0 && (
        <section className="pb-16 md:pb-20 px-4 bg-ivory">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-xl font-serif font-bold text-foreground mb-6">Événements similaires</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {similar.map((ev) => (
                <Link
                  key={ev.id}
                  to={`/agenda/${ev.id}`}
                  className="group rounded-xl border border-border bg-card overflow-hidden hover:border-gold-light hover:shadow-lg transition-all"
                >
                  <div className="relative h-32 overflow-hidden bg-navy-dark">
                    {ev.imageUrl ? (
                      <img
                        src={ev.imageUrl}
                        alt={ev.title}
                        loading="lazy" decoding="async"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-navy to-navy-dark" />
                    )}
                  </div>
                  <div className="p-4">
                    <p className="text-[11px] text-muted-foreground font-medium mb-1">{ev.fullDate}</p>
                    <p className="font-serif font-semibold text-foreground text-sm leading-snug line-clamp-2 group-hover:text-gold-dark transition-colors">
                      {ev.title}
                    </p>
                    <span className="inline-flex items-center gap-1 mt-2 text-xs font-semibold text-gold-dark">
                      Voir <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
};

export default EventPage;
