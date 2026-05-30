import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { articles } from "@/data/articles";

const slides = articles.map((a) => ({
  image: a.image,
  badge: a.badge,
  title: a.title,
  meta: a.meta,
  cta: a.cta,
  href: `/actualites/${a.slug}`,
  countdownTo: a.countdownTo,
  archive: a.archive,
  hideOverlay: a.hideSlideOverlay,
  objectPosition: a.slideObjectPosition,
  objectFit: a.slideObjectFit ?? "cover",
}));

const useCountdown = (target?: string) => {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!target) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [target]);
  if (!target) return null;
  const diff = Math.max(0, new Date(target).getTime() - now);
  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff % 86_400_000) / 3_600_000);
  const minutes = Math.floor((diff % 3_600_000) / 60_000);
  const seconds = Math.floor((diff % 60_000) / 1000);
  return { days, hours, minutes, seconds };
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
      className="relative w-full h-[92vh] min-h-[560px] overflow-hidden pt-28 md:pt-32 lg:pt-36 bg-navy-dark"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      aria-roledescription="carousel"
    >
      {/* Gold top line */}
      <div className="absolute top-0 left-0 right-0 h-1 gold-gradient opacity-80 z-30" />

      {/* Slides — photos en exergue */}
      {slides.map((slide, i) => {
        const active = i === index;
        const isContain = slide.objectFit === "contain";
        return (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-[1400ms] ease-out ${
              active ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
            aria-hidden={!active}
          >
            {/* Background blurred fill (only useful when image is "contain" — keeps the design premium without cropping the poster) */}
            {isContain && (
              <div
                className="absolute inset-0 bg-center bg-cover scale-110 blur-2xl opacity-60"
                style={{ backgroundImage: `url(${slide.image})` }}
                aria-hidden
              />
            )}

            <img
              src={slide.image}
              alt={slide.title}
              width={1920}
              height={1080}
              style={{
                objectFit: isContain ? "contain" : "cover",
                objectPosition: slide.objectPosition ?? "center",
              }}
              className={`absolute inset-0 w-full h-full transition-transform duration-[9000ms] ease-out ${
                active && !isContain ? "scale-110" : "scale-100"
              }`}
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : "auto"}
              decoding={i === 0 ? "async" : undefined}
            />

            {/* Overlay — léger quand l'image porte déjà le texte, plus marqué sinon */}
            <div
              className={`absolute inset-0 ${
                slide.hideOverlay
                  ? "bg-gradient-to-t from-navy-dark/55 via-navy-dark/0 to-navy-dark/10"
                  : "bg-gradient-to-t from-navy-dark/85 via-navy-dark/25 to-navy-dark/40"
              }`}
            />

            {/* Contenu condensé en bas */}
            <div className="relative z-10 h-full flex items-end pb-20 md:pb-24 px-4 sm:px-8">
              <div className="max-w-3xl mx-auto md:mx-0 md:ml-[8%] text-center md:text-left">
                {!slide.hideOverlay && slide.badge && (
                  <div className={`inline-block mb-4 px-4 py-1.5 rounded-full border border-gold-light/40 bg-gold/10 backdrop-blur-sm ${active ? "animate-fade-up" : ""}`}>
                    <span className="text-gold-light text-xs font-semibold tracking-[0.2em] uppercase">
                      {slide.badge}
                    </span>
                  </div>
                )}
                {!slide.hideOverlay && (
                  <h2 className={`text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-primary-foreground leading-tight mb-3 ${active ? "animate-fade-up-delay" : ""}`}>
                    {slide.title}
                  </h2>
                )}
                {!slide.hideOverlay && slide.meta && (
                  <p className={`text-gold-light text-sm md:text-base font-medium tracking-wide mb-5 ${active ? "animate-fade-up-delay" : ""}`}>
                    {slide.meta}
                  </p>
                )}

                {slide.countdownTo && countdown && active && (
                  <>
                    <div className="inline-block mb-3 px-3 py-1 rounded-full border border-gold-light/40 bg-navy-dark/50 backdrop-blur-md animate-fade-up-delay-2">
                      <span className="text-gold-light text-[10px] sm:text-[11px] font-bold tracking-[0.22em] uppercase">
                        Événement officiel · 30 mai 2026
                      </span>
                    </div>
                    <div className="flex justify-center md:justify-start gap-2 sm:gap-3 md:gap-4 mb-6 animate-fade-up-delay-2">
                      {[
                        { label: "Jours", value: countdown.days },
                        { label: "Heures", value: countdown.hours },
                        { label: "Min", value: countdown.minutes },
                        { label: "Sec", value: countdown.seconds },
                      ].map((u) => (
                        <div
                          key={u.label}
                          className="min-w-[56px] sm:min-w-[70px] md:min-w-[80px] px-2 sm:px-3 py-2 rounded-xl border border-gold-light/30 bg-navy-dark/60 backdrop-blur-md text-center transition-transform"
                        >
                          <div className="text-lg sm:text-2xl md:text-3xl font-serif font-bold gold-text leading-none tabular-nums">
                            {String(u.value).padStart(2, "0")}
                          </div>
                          <div className="text-[9px] sm:text-[10px] md:text-xs text-primary-foreground/70 mt-1 tracking-wider uppercase">
                            {u.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                <div className={`flex flex-col sm:flex-row gap-3 justify-center md:justify-start ${active ? "animate-fade-up-delay-2" : ""}`}>
                  {slide.countdownTo && (
                    <Link
                      to="/prise-de-possession-canonique#live"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[hsl(0_70%_42%)] text-white font-semibold text-sm tracking-wide hover:bg-[hsl(0_70%_36%)] transition-colors shadow-lg"
                    >
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                      </span>
                      Suivre en direct
                    </Link>
                  )}
                  <Link
                    to={slide.href}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg gold-gradient text-navy-dark font-semibold text-sm tracking-wide hover:opacity-90 transition-opacity shadow-lg"
                  >
                    Lire l'actualité
                    <ArrowRight className="w-4 h-4" />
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
    </section>
  );
};

export default HeroSlider;
