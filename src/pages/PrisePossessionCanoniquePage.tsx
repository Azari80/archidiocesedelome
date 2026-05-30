import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Radio, CalendarDays, BookOpen, Images, ArrowRight, Download, ExternalLink, Clock, MapPin, FileText, Newspaper, CheckCircle2, Users, DoorOpen, Church, ScrollText, Crown, Handshake, Wine, PenLine, MessageSquareQuote, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TopAnnouncementBar from "@/components/TopAnnouncementBar";
import { useCurrentLive } from "@/hooks/useLiveStream";
import { useGalleryPhotos } from "@/hooks/useGalleryPhotos";
import { useTempsForts } from "@/hooks/useTempsForts";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import cathedral from "@/assets/hero-cathedral.jpg";
import portrait from "@/assets/gaglo-officiel-portrait.png";
import prisePoster from "@/assets/prise-possession-canonique-hero.png";

const TARGET = "2026-05-30T09:00:00+00:00";
const LIVE_URL = "https://www.youtube.com/live/FZYc-SaOrZ8?si=1k2urUEvM6VW_22Q";
const LIVE_VIDEO_ID = "FZYc-SaOrZ8";

const useCountdown = () => {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, new Date(TARGET).getTime() - now);
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff % 86_400_000) / 3_600_000),
    minutes: Math.floor((diff % 3_600_000) / 60_000),
    seconds: Math.floor((diff % 60_000) / 1000),
    done: diff === 0,
  };
};

const programme = [
  { time: "08h00", title: "Accueil des fidèles", desc: "Rassemblement à la Cathédrale Sacré-Cœur de Lomé." },
  { time: "08h30", title: "Procession d'entrée", desc: "Cortège épiscopal et clergé diocésain." },
  { time: "09h00", title: "Messe solennelle", desc: "Célébration eucharistique présidée par Mgr Isaac Jogues Gaglo." },
  { time: "10h30", title: "Installation à la cathèdre", desc: "Lecture de la bulle pontificale et prise de possession canonique." },
  { time: "11h30", title: "Allocutions officielles", desc: "Messages des autorités ecclésiastiques et civiles." },
  { time: "12h15", title: "Bénédiction finale", desc: "Bénédiction solennelle et envoi en mission." },
];

const fallbackGallery: { src: string; caption: string | null }[] = [];

const presseLinks = [
  { source: "Vatican News", title: "Le pape Léon XIV nomme Mgr Gaglo Archevêque de Lomé", url: "#" },
  { source: "La Croix Africa", title: "Togo : un nouveau pasteur pour l'Église de Lomé", url: "#" },
  { source: "Radio Maria Togo", title: "Couverture en direct de la prise de possession", url: "#" },
];

const tempsFortsIcons = [Users, DoorOpen, Church, ScrollText, Crown, Handshake, Wine, PenLine, MessageSquareQuote, Sparkles];

const PrisePossessionCanoniquePage = () => {
  const cd = useCountdown();
  const { live } = useCurrentLive();
  const [lightbox, setLightbox] = useState<string | null>(null);
  const { photos } = useGalleryPhotos("journee-historique");
  const { etapes } = useTempsForts();
  const galleryItems = photos.length > 0
    ? photos.map((p) => ({ src: p.image_url, caption: p.caption || p.title || null }))
    : fallbackGallery;

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Prise de possession canonique – Mgr Gaglo</title>
        <meta name="description" content="Suivez en direct la prise de possession canonique de Monseigneur Isaac Jogues Gaglo et découvrez le nouveau portail officiel de l'Archidiocèse de Lomé." />
        <link rel="canonical" href="https://archidiocesedelome.tg/prise-de-possession-canonique" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Prise de possession canonique de Mgr Isaac Jogues Gaglo" />
        <meta property="og:description" content="Une journée historique pour l'Église-Famille de Dieu à Lomé — 30 mai 2026, Cathédrale Sacré-Cœur." />
        <meta property="og:url" content="https://archidiocesedelome.tg/prise-de-possession-canonique" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Event",
          name: "Prise de possession canonique de Mgr Isaac Jogues Gaglo",
          startDate: "2026-05-30T09:00:00+00:00",
          eventStatus: "https://schema.org/EventScheduled",
          eventAttendanceMode: "https://schema.org/MixedEventAttendanceMode",
          location: {
            "@type": "Place",
            name: "Cathédrale Sacré-Cœur de Lomé",
            address: { "@type": "PostalAddress", addressLocality: "Lomé", addressCountry: "TG" },
          },
          organizer: { "@type": "Organization", name: "Archidiocèse de Lomé", url: "https://archidiocesedelome.tg" },
          description: "Célébration solennelle de la prise de possession canonique de Mgr Isaac Jogues Gaglo, Archevêque de Lomé.",
        })}</script>
      </Helmet>

      <TopAnnouncementBar />
      <Navbar />

      {/* HERO */}
      <section className="relative min-h-[90vh] flex items-end overflow-hidden bg-navy-dark pt-28">
        <img src={cathedral} alt="Cathédrale Sacré-Cœur de Lomé" className="absolute inset-0 w-full h-full object-cover scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/85 to-navy-dark/40" />
        <div className="absolute top-0 left-0 right-0 h-1 gold-gradient opacity-80" />

        <div className="relative z-10 w-full max-w-6xl mx-auto px-4 pb-16 md:pb-24 grid md:grid-cols-[1fr_auto] gap-8 items-end">
          <div className="text-center md:text-left">
            <div className="inline-block mb-5 px-4 py-1.5 rounded-full border border-gold-light/40 bg-navy-dark/40 backdrop-blur-sm animate-fade-up">
              <span className="text-gold-light text-[11px] font-bold tracking-[0.25em] uppercase">
                Événement officiel · 30 mai 2026
              </span>
            </div>
            <h1 className="font-serif font-bold text-primary-foreground text-3xl md:text-5xl lg:text-6xl leading-tight mb-4 animate-fade-up-delay">
              Prise de possession canonique de<br/>
              <span className="gold-text">Monseigneur Isaac Jogues Gaglo</span>
            </h1>
            <p className="text-primary-foreground/85 text-base md:text-lg max-w-2xl md:mx-0 mx-auto mb-3 animate-fade-up-delay">
              Une journée historique pour l'Église-Famille de Dieu à Lomé
            </p>
            <p className="inline-flex items-center gap-2 text-gold-light/90 text-sm mb-8 animate-fade-up-delay">
              <MapPin className="w-4 h-4" /> Cathédrale Sacré-Cœur de Lomé · 9h00
            </p>

            <div className="flex flex-wrap gap-3 justify-center md:justify-start animate-fade-up-delay-2">
              <a href="#live" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[hsl(0_70%_42%)] text-white text-sm font-semibold shadow-lg hover:bg-[hsl(0_70%_36%)] transition-colors">
                <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span></span>
                Suivre le direct
              </a>
              <a href="#programme" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg gold-gradient text-navy-dark text-sm font-semibold shadow-lg hover:opacity-90 transition-opacity">
                <CalendarDays className="w-4 h-4" /> Programme officiel
              </a>
              <a href="#homelie" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-gold-light/50 text-primary-foreground text-sm font-medium backdrop-blur-sm hover:bg-gold/10 transition-colors">
                <Download className="w-4 h-4" /> Télécharger le livret
              </a>
              <a href="#galerie" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-gold-light/50 text-primary-foreground text-sm font-medium backdrop-blur-sm hover:bg-gold/10 transition-colors">
                <Images className="w-4 h-4" /> Galerie officielle
              </a>
            </div>
          </div>

          {/* Countdown / Live CTA */}
          <div className="rounded-2xl border border-gold-light/30 bg-navy-dark/60 backdrop-blur-xl p-5 animate-fade-up-delay-2 mx-auto md:mx-0 shadow-2xl">
            {!cd.done ? (
              <>
                <p className="text-gold-light text-[10px] font-bold tracking-[0.25em] uppercase text-center mb-3">Compte à rebours</p>
                <div className="grid grid-cols-4 gap-2" role="timer" aria-label="Compte à rebours jusqu'à la prise de possession canonique">
                  {[
                    { v: cd.days, l: "Jours" },
                    { v: cd.hours, l: "Heures" },
                    { v: cd.minutes, l: "Min" },
                    { v: cd.seconds, l: "Sec" },
                  ].map((u) => (
                    <div key={u.l} className="min-w-[58px] text-center rounded-lg bg-navy-dark/50 border border-gold-light/20 py-2 transition-transform hover:scale-105">
                      <div className="font-serif text-2xl md:text-3xl gold-text tabular-nums leading-none animate-fade-in">{String(u.v).padStart(2, "0")}</div>
                      <div className="text-[9px] text-primary-foreground/65 mt-1 tracking-wider uppercase">{u.l}</div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-2">
                <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 rounded-full bg-[hsl(0_70%_42%)]/20 border border-[hsl(0_70%_55%)]/40">
                  <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[hsl(0_70%_60%)] opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-[hsl(0_70%_55%)]"></span></span>
                  <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-[hsl(0_70%_75%)]">En direct</span>
                </div>
                <p className="font-serif gold-text text-lg md:text-xl mb-3">La cérémonie est en direct</p>
                <a href="https://www.archidiocesedelome.tg" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg gold-gradient text-navy-dark text-sm font-semibold shadow-lg hover:opacity-90 transition-opacity">
                  Suivre le direct <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* MESSAGE */}
      <section id="message" className="py-20 md:py-24 bg-ivory">
        <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-[280px_1fr] gap-10 items-start">
          <div className="relative mx-auto md:mx-0 w-56 md:w-full">
            <div className="absolute -inset-2 rounded-full gold-gradient opacity-30 blur-xl" />
            <img src={portrait} alt="Mgr Isaac Jogues Gaglo" className="relative rounded-2xl shadow-xl border border-gold-light/30 w-full object-cover aspect-[3/4]" />
          </div>
          <div className="prose-justify">
            <div className="inline-block mb-3 px-3 py-1 rounded-full border border-gold-light/40 bg-gold/10">
              <span className="text-gold-dark text-[10px] font-bold tracking-[0.2em] uppercase">Mot de l'Archevêque</span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl text-navy-dark mb-5">À l'Église-Famille de Dieu à Lomé</h2>
            <p className="text-navy-dark/80 leading-relaxed mb-4">
              « Bien-aimés frères et sœurs, c'est dans un esprit de profonde action de grâce et de
              communion fraternelle que je m'apprête à recevoir la charge pastorale de cette
              Église particulière de Lomé. »
            </p>
            <p className="text-navy-dark/80 leading-relaxed mb-4">
              « Ensemble, sous le regard de la Vierge Marie et à l'école du Sacré-Cœur de Jésus,
              avançons sur les chemins de la mission, de la sainteté et du service. »
            </p>
            <p className="font-serif italic text-navy-dark mt-6">+ Isaac Jogues Kodjo Agbéménya Gaglo</p>
            <p className="text-xs text-navy-dark/60 tracking-wide uppercase">Archevêque nommé de Lomé</p>
          </div>
        </div>
      </section>

      {/* PROGRAMME */}
      <section id="programme" className="py-20 md:py-24 bg-secondary/40">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-block mb-3 px-3 py-1 rounded-full border border-gold-light/40 bg-gold/10">
              <span className="text-gold-dark text-[10px] font-bold tracking-[0.2em] uppercase">Programme liturgique</span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl text-navy-dark">Déroulé de la journée</h2>
          </div>
          <ol className="relative border-l-2 border-gold-light/40 ml-4 md:ml-0 md:mx-auto md:max-w-2xl space-y-6">
            {programme.map((p, i) => (
              <li key={i} className="pl-8 relative">
                <span className="absolute -left-[11px] top-1 w-5 h-5 rounded-full gold-gradient border-2 border-ivory shadow" />
                <div className="rounded-xl bg-card border border-gold-light/25 shadow-sm p-5 hover:shadow-md hover:border-gold-light/50 transition-all">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="w-4 h-4 text-gold-dark" />
                    <span className="text-xs font-bold tracking-wider uppercase text-gold-dark">{p.time}</span>
                  </div>
                  <h3 className="font-serif text-lg text-navy-dark mb-1">{p.title}</h3>
                  <p className="text-sm text-navy-dark/70 leading-relaxed">{p.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* LIVE */}
      <section id="live" className="py-20 md:py-24 bg-navy-dark text-primary-foreground">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 rounded-full bg-[hsl(0_70%_42%)]/20 border border-[hsl(0_70%_55%)]/40">
            <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[hsl(0_70%_60%)] opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-[hsl(0_70%_55%)]"></span></span>
            <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-[hsl(0_70%_75%)]">En direct</span>
          </div>
          <h2 className="font-serif text-3xl md:text-4xl mb-3">Suivre la célébration en direct</h2>
          <p className="text-primary-foreground/70 max-w-2xl mx-auto mb-10">
            Retrouvez ici la retransmission officielle de la messe et de la prise de possession canonique.
          </p>
          <div className="relative rounded-2xl overflow-hidden border border-gold-light/30 shadow-2xl aspect-video bg-black">
            {cd.done && live?.youtubeVideoId ? (
              <iframe
                className="absolute inset-0 w-full h-full"
                src={`https://www.youtube.com/embed/${live.youtubeVideoId}?rel=0&autoplay=1`}
                title={live.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <>
                <img
                  src={prisePoster}
                  alt="Affiche officielle — Prise de possession canonique de Mgr Isaac Jogues Gaglo"
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 via-navy-dark/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 md:p-6 text-center">
                  {cd.done ? (
                    <a href="https://www.archidiocesedelome.tg" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg gold-gradient text-navy-dark text-sm font-semibold shadow-lg hover:opacity-90 transition-opacity">
                      Suivre le direct <ArrowRight className="w-4 h-4" />
                    </a>
                  ) : (
                    <p className="text-primary-foreground/85 text-xs md:text-sm tracking-wide">
                      Direct disponible le 30 mai 2026 à 9h00
                    </p>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* TEMPS FORTS */}
      <section id="temps-forts" className="py-20 md:py-24 bg-ivory">
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-block mb-3 px-3 py-1 rounded-full border border-gold-light/40 bg-gold/10">
              <span className="text-gold-dark text-[10px] font-bold tracking-[0.2em] uppercase">Le jour J</span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl text-navy-dark mb-3">Temps forts de la journée</h2>
            <p className="text-navy-dark/65 text-sm">Le déroulé liturgique de la prise de possession canonique.</p>
          </div>

          {etapes.length === 0 ? (
            <div className="rounded-2xl border border-gold-light/30 bg-card p-10 text-center">
              <Newspaper className="w-10 h-10 text-gold-dark mx-auto mb-3" />
              <p className="text-navy-dark/70">Les temps forts seront publiés ici en direct le 30 mai 2026.</p>
            </div>
          ) : (
            <ol className="relative ml-5 md:ml-7">
              {/* Ligne verticale */}
              <span className="absolute left-0 top-2 bottom-2 w-0.5 bg-gradient-to-b from-gold-light/40 via-gold-light/30 to-gold-light/10" aria-hidden="true" />
              {etapes.map((e, i) => {
                const Icon = tempsFortsIcons[i % tempsFortsIcons.length];
                const isDone = e.status === "done";
                const isCurrent = e.status === "in_progress";
                return (
                  <li
                    key={e.id}
                    className="relative pl-10 md:pl-12 pb-7 last:pb-0 animate-fade-in"
                    style={{ animationDelay: `${i * 70}ms` }}
                  >
                    {/* Pastille */}
                    <span
                      className={`absolute -left-[14px] md:-left-[18px] top-1 flex items-center justify-center w-9 h-9 rounded-full border-2 shadow-sm transition-all ${
                        isDone
                          ? "bg-[hsl(142_55%_45%)] border-[hsl(142_55%_38%)] text-white"
                          : isCurrent
                          ? "gold-gradient border-gold-dark text-navy-dark scale-110 ring-4 ring-gold/30 animate-pulse"
                          : "bg-secondary border-gold-light/40 text-navy-dark/50"
                      }`}
                      aria-hidden="true"
                    >
                      {isDone ? <CheckCircle2 className="w-5 h-5" /> : <Icon className="w-4 h-4" />}
                    </span>

                    <div
                      className={`rounded-xl border p-4 md:p-5 transition-all ${
                        isCurrent
                          ? "border-gold-light/60 bg-gold/10 shadow-md"
                          : isDone
                          ? "border-gold-light/20 bg-card"
                          : "border-gold-light/20 bg-card/70"
                      } ${e.status === "upcoming" ? "opacity-80" : ""}`}
                    >
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        {e.time_label && (
                          <span className="inline-flex items-center gap-1 text-xs font-bold tracking-wider uppercase text-gold-dark">
                            <Clock className="w-3.5 h-3.5" /> {e.time_label}
                          </span>
                        )}
                        {isCurrent && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold tracking-[0.15em] uppercase text-gold-dark bg-gold/20 rounded-full px-2 py-0.5">
                            En cours
                          </span>
                        )}
                        {isDone && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold tracking-[0.15em] uppercase text-[hsl(142_45%_35%)] bg-[hsl(142_55%_45%)]/15 rounded-full px-2 py-0.5">
                            Terminé
                          </span>
                        )}
                      </div>
                      <h3 className={`font-serif text-lg leading-snug ${isCurrent ? "text-navy-dark" : "text-navy-dark"}`}>{e.title}</h3>
                      {e.description && (
                        <p className="text-sm text-navy-dark/70 leading-relaxed mt-1">{e.description}</p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          )}
        </div>
      </section>


      {/* GALERIE */}
      <section id="galerie" className="py-20 md:py-24 bg-secondary/40">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-block mb-3 px-3 py-1 rounded-full border border-gold-light/40 bg-gold/10">
              <span className="text-gold-dark text-[10px] font-bold tracking-[0.2em] uppercase">Galerie officielle</span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl text-navy-dark">Une journée historique en images</h2>
          </div>
          <div className="columns-2 md:columns-3 gap-4 space-y-4">
            {galleryItems.map((item, i) => (
              <button key={i} onClick={() => setLightbox(item.src)} className="relative block w-full break-inside-avoid overflow-hidden rounded-xl border border-gold-light/25 shadow-sm hover:shadow-xl transition-all group">
                <img src={item.src} alt={item.caption ?? `Photo ${i + 1}`} loading="lazy" className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105" />
                {item.caption && (
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-dark/85 to-transparent text-primary-foreground text-xs font-medium px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity text-left">
                    {item.caption}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
        <Dialog open={!!lightbox} onOpenChange={(v) => { if (!v) setLightbox(null); }}>
          <DialogContent className="max-w-5xl bg-navy-dark border-gold-light/30 p-2">
            {lightbox && <img src={lightbox} alt="" className="w-full h-auto rounded-lg" />}
          </DialogContent>
        </Dialog>
      </section>

      {/* HOMELIE */}
      <section id="homelie" className="py-20 md:py-24 bg-ivory">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-block mb-3 px-3 py-1 rounded-full border border-gold-light/40 bg-gold/10">
              <span className="text-gold-dark text-[10px] font-bold tracking-[0.2em] uppercase">Textes officiels</span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl text-navy-dark">Homélie & discours</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {[
              { title: "Homélie de l'Archevêque", desc: "Le texte intégral prononcé en la Cathédrale." },
              { title: "Discours d'installation", desc: "Allocution de prise de possession canonique." },
            ].map((d) => (
              <div key={d.title} className="rounded-2xl border border-gold-light/30 bg-card p-6 hover:shadow-lg transition-shadow">
                <FileText className="w-8 h-8 text-gold-dark mb-3" />
                <h3 className="font-serif text-lg text-navy-dark mb-2">{d.title}</h3>
                <p className="text-sm text-navy-dark/65 mb-4">{d.desc}</p>
                <p className="text-xs text-navy-dark/50 italic">Document bientôt disponible</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRESSE */}
      <section id="presse" className="py-20 md:py-24 bg-secondary/40">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-block mb-3 px-3 py-1 rounded-full border border-gold-light/40 bg-gold/10">
              <span className="text-gold-dark text-[10px] font-bold tracking-[0.2em] uppercase">Revue de presse</span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl text-navy-dark">Ils parlent de l'événement</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {presseLinks.map((p) => (
              <a key={p.title} href={p.url} target="_blank" rel="noopener noreferrer" className="block rounded-2xl border border-gold-light/30 bg-card p-6 hover:shadow-lg hover:border-gold-light/60 transition-all">
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-gold-dark">{p.source}</span>
                <h3 className="font-serif text-base text-navy-dark mt-2 mb-3 leading-snug">{p.title}</h3>
                <span className="inline-flex items-center gap-1 text-xs text-navy-dark/60">
                  Lire l'article <ExternalLink className="w-3 h-3" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PrisePossessionCanoniquePage;
