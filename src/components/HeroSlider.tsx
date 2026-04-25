import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import slidePrise from "@/assets/slide-prise-possession.png";
import slideNomination from "@/assets/slide-nomination.png";
import slideChrismale from "@/assets/slide-messe-chrismale.png";
import slideCathedral from "@/assets/hero-cathedral.jpg";

type Slide = {
  image: string;
  badge?: string;
  title: string;
  meta?: string;
  text: string;
  cta: string;
  href: string;
  countdownTo?: string;
};

const slides: Slide[] = [
  {
    image: slidePrise,
    badge: "Événement majeur",
    title: "Prise de possession canonique de Mgr Isaac Jogues Kodjo Agbéménya Gaglo",
    meta: "30 mai 2026 — 9h · Cathédrale Sacré-Cœur de Lomé",
    text: "Dans une profonde action de grâce et une grande espérance, l'Église-Famille de Dieu à Lomé se prépare à accueillir son nouveau Pasteur. La célébration solennelle marquera l'entrée officielle de Mgr Isaac Jogues Kodjo Agbéménya Gaglo dans sa mission au service du Peuple de Dieu.",
    cta: "Voir les détails",
    href: "/nomination-archeveque-lome-2026",
    countdownTo: "2026-05-30T09:00:00+00:00",
  },
  {
    image: slideNomination,
    badge: "Annonce officielle",
    title: "Nomination de l'Archevêque de Lomé",
    text: "Le Saint-Siège, par l'intermédiaire du Nonce Apostolique au Togo, a annoncé la nomination de Mgr Isaac Jogues Kodjo Agbéménya Gaglo comme Archevêque de Lomé, appelé à guider le Peuple de Dieu dans la foi, l'espérance et la charité.",
    cta: "Lire l'annonce",
    href: "/nomination-archeveque-lome-2026",
  },
  {
    image: slideChrismale,
    badge: "Liturgie",
    title: "Messe chrismale — 31 mars 2026",
    text: "Dans une profonde communion sacerdotale, plus de quatre cents prêtres se sont rassemblés autour de leur pasteur. Présidée par Mgr Isaac Jogues Gaglo, en présence de Mgr Denis Komivi Amouzou-Dzakpah, archevêque émérite, cette célébration a manifesté l'unité et la vitalité spirituelle de l'Église à Lomé.",
    cta: "Voir les photos",
    href: "/#actualites",
  },
  {
    image: slideCathedral,
    badge: "Archidiocèse",
    title: "Bienvenue dans l'Archidiocèse de Lomé",
    text: "Au cœur de la vie spirituelle du peuple togolais, l'Archidiocèse de Lomé est un lieu de foi vivante, de communion et de mission. La Cathédrale Sacré-Cœur de Jésus en est le signe visible et le centre spirituel.",
    cta: "Découvrir",
    href: "/archeveque-de-lome",
  },
];

const useCountdown = (target?: string) => {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!target) return;
    const id = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(id);
  }, [target]);
  if (!target) return null;
  const diff = Math.max(0, new Date(target).getTime() - now);
  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff % 86_400_000) / 3_600_000);
  const minutes = Math.floor((diff % 3_600_000) / 60_000);
  return { days, hours, minutes };
};

const HeroSlider = () => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const countdown = useCountdown(slides[0].countdownTo);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), 7000);
    return () => clearInterval(id);
  }, [paused]);

  const go = (dir: 1 | -1) =>
    setIndex((i) => (i + dir + slides.length) % slides.length);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current == null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
    touchStartX.current = null;
  };

  return (
    <section
      className="relative w-full h-[92vh] min-h-[560px] overflow-hidden pt-14 md:pt-16 bg-navy-dark"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      aria-roledescription="carousel"
    >
      {/* Gold top line */}
      <div className="absolute top-0 left-0 right-0 h-1 gold-gradient opacity-80 z-30" />

      {/* Slides */}
      {slides.map((slide, i) => {
        const active = i === index;
        return (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-[1400ms] ease-out ${
              active ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
            aria-hidden={!active}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className={`absolute inset-0 w-full h-full object-cover transition-transform duration-[9000ms] ease-out ${
                active ? "scale-110" : "scale-100"
              }`}
              loading={i === 0 ? "eager" : "lazy"}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-navy-dark/80 via-navy-dark/55 to-navy-dark/90" />
            <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/80 via-transparent to-transparent" />

            <div className="relative z-10 h-full flex items-center px-4 sm:px-8">
              <div className="max-w-3xl mx-auto md:mx-0 md:ml-[8%] text-center md:text-left">
                {slide.badge && (
                  <div className={`inline-block mb-5 px-4 py-1.5 rounded-full border border-gold-light/40 bg-gold/10 backdrop-blur-sm ${active ? "animate-fade-up" : ""}`}>
                    <span className="text-gold-light text-xs font-semibold tracking-[0.2em] uppercase">
                      {slide.badge}
                    </span>
                  </div>
                )}
                <h1 className={`text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-primary-foreground leading-tight mb-5 ${active ? "animate-fade-up-delay" : ""}`}>
                  {slide.title}
                </h1>
                {slide.meta && (
                  <p className={`text-gold-light text-sm md:text-base font-medium tracking-wide mb-4 ${active ? "animate-fade-up-delay" : ""}`}>
                    {slide.meta}
                  </p>
                )}
                <p className={`text-primary-foreground/80 text-sm md:text-lg leading-relaxed mb-8 max-w-2xl mx-auto md:mx-0 ${active ? "animate-fade-up-delay-2" : ""}`}>
                  {slide.text}
                </p>

                {slide.countdownTo && countdown && active && (
                  <div className="flex justify-center md:justify-start gap-3 sm:gap-4 mb-8 animate-fade-up-delay-2">
                    {[
                      { label: "Jours", value: countdown.days },
                      { label: "Heures", value: countdown.hours },
                      { label: "Minutes", value: countdown.minutes },
                    ].map((u) => (
                      <div
                        key={u.label}
                        className="min-w-[70px] sm:min-w-[88px] px-3 py-2 sm:px-4 sm:py-3 rounded-xl border border-gold-light/30 bg-navy-dark/60 backdrop-blur-md text-center"
                      >
                        <div className="text-xl sm:text-3xl font-serif font-bold gold-text leading-none">
                          {String(u.value).padStart(2, "0")}
                        </div>
                        <div className="text-[10px] sm:text-xs text-primary-foreground/60 mt-1 tracking-wider uppercase">
                          {u.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className={`flex flex-col sm:flex-row gap-3 justify-center md:justify-start ${active ? "animate-fade-up-delay-2" : ""}`}>
                  <Link
                    to={slide.href}
                    className="px-7 py-3.5 rounded-lg gold-gradient text-navy-dark font-semibold text-sm tracking-wide hover:opacity-90 transition-opacity shadow-lg text-center"
                  >
                    {slide.cta}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Arrows */}
      <button
        onClick={() => go(-1)}
        className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 items-center justify-center rounded-full bg-navy-dark/50 backdrop-blur-sm border border-gold-light/30 text-primary-foreground hover:bg-gold/20 transition-colors"
        aria-label="Précédent"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={() => go(1)}
        className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 items-center justify-center rounded-full bg-navy-dark/50 backdrop-blur-sm border border-gold-light/30 text-primary-foreground hover:bg-gold/20 transition-colors"
        aria-label="Suivant"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-0 right-0 z-20 flex justify-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`Aller au slide ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === index ? "w-10 gold-gradient" : "w-2 bg-primary-foreground/40 hover:bg-primary-foreground/70"
            }`}
          />
        ))}
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent z-10 pointer-events-none" />
    </section>
  );
};

export default HeroSlider;
