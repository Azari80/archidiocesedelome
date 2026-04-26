import { CalendarDays, CalendarPlus, Clock, MapPin } from "lucide-react";

const events = [
  {
    date: "31",
    month: "Mar",
    title: "Messe chrismale",
    desc: "Cathédrale du Sacré-Cœur de Lomé",
    time: "10h00",
    type: "Liturgie",
    fullDate: "31 mars 2026",
    description:
      "Célébration de la Messe chrismale avec le presbyterium diocésain, les consacrés et les fidèles de l'Archidiocèse.",
  },
  {
    date: "30",
    month: "Mai",
    title: "Prise de possession canonique du siège métropolitain",
    desc: "Cathédrale du Sacré-Cœur de Lomé",
    time: "9h00",
    type: "Événement majeur",
    fullDate: "30 mai 2026",
    description:
      "Prise de possession canonique de Son Excellence Mgr Isaac Jogues Kodjo Agbéménya Gaglo comme Archevêque métropolitain de Lomé.",
  },
  {
    date: "30",
    month: "Juil",
    title: "Journées Nationales de la Jeunesse",
    desc: "Archidiocèse de Lomé",
    time: "Du 30 juillet au 2 août 2026",
    type: "Rassemblement",
    fullDate: "30 juillet — 2 août 2026",
    description:
      "Rassemblement national des jeunes autour du thème : « Prenez courage. Moi, j'ai vaincu le monde » (Jn 16, 33).",
  },
];

const typeColors: Record<string, string> = {
  Liturgie: "bg-gold/10 text-gold-dark",
  "Événement majeur": "bg-gold/20 text-gold-dark",
  Rassemblement: "bg-gold/10 text-gold-dark",
};

const monthMap: Record<string, number> = { Jan: 0, Fév: 1, Mar: 2, Avr: 3, Mai: 4, Juin: 5, Juil: 6, Août: 7, Sep: 8, Oct: 9, Nov: 10, Déc: 11 };

const AgendaSection = () => {
  const addToCalendar = (event: typeof events[0]) => {
    const m = monthMap[event.month] ?? 0;
    const hourMatch = event.time.match(/(\d{1,2})h(\d{0,2})/);
    const hour = hourMatch ? parseInt(hourMatch[1]) : 9;
    const minute = hourMatch && hourMatch[2] ? parseInt(hourMatch[2]) : 0;
    const start = new Date(Date.UTC(2026, m, parseInt(event.date), hour, minute))
      .toISOString()
      .replace(/[-:]/g, "")
      .split(".")[0] + "Z";
    const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(event.title)}&details=${encodeURIComponent(event.description)}&location=${encodeURIComponent(event.desc)}&dates=${start}/${start}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="py-16 md:py-24 px-4 bg-ivory" id="agenda">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="w-16 h-0.5 gold-gradient mx-auto mb-6" />
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-3">
            <CalendarDays className="w-6 h-6 inline-block mr-2 text-gold-dark -mt-1" />
            Agenda de l'Archidiocèse
          </h2>
          <p className="text-muted-foreground text-sm">Événements et célébrations à venir</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {events.map((ev, i) => (
            <div
              key={i}
              className="group flex gap-4 p-5 rounded-xl bg-card border border-border card-hover"
            >
              {/* Date block */}
              <div className="flex-shrink-0 w-16 h-16 rounded-xl gold-gradient flex flex-col items-center justify-center text-navy-dark">
                <span className="text-xl font-bold leading-none">{ev.date}</span>
                <span className="text-[10px] font-semibold uppercase tracking-wider">{ev.month}</span>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${typeColors[ev.type] || "bg-muted text-muted-foreground"}`}>
                    {ev.type}
                  </span>
                  <span className="text-[11px] text-muted-foreground font-medium">{ev.fullDate}</span>
                </div>
                <h3 className="font-serif font-semibold text-foreground text-sm leading-snug mb-1.5">
                  {ev.title}
                </h3>
                <p className="text-xs text-muted-foreground/90 leading-relaxed mb-2 line-clamp-2">
                  {ev.description}
                </p>
                <div className="flex flex-wrap items-center gap-3 text-muted-foreground text-xs">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {ev.desc}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {ev.time}
                  </span>
                </div>
              </div>

              {/* Add to calendar */}
              <button
                onClick={() => addToCalendar(ev)}
                className="flex-shrink-0 self-start p-2 rounded-lg hover:bg-gold/10 transition-colors"
                title="Ajouter à mon agenda"
                aria-label="Ajouter à mon agenda"
              >
                <CalendarPlus className="w-5 h-5 text-gold-dark" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AgendaSection;
