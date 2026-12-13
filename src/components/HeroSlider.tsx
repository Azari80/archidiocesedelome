import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, ArrowRight, Play, Camera, Newspaper } from "lucide-react";
import { useHomeSliderArticles } from "@/hooks/useHomeArticles";
import heroCathedral from "@/assets/hero-cathedral.webp";
import mobileCathedral from "@/assets/hero-cathedral-800.webp";

type Slide = {
  image: string;
  badge?: string;
  title: string;
  meta?: string;
  href: string;
  archive?: boolean;
  objectPosition?: string;
  objectFit?: "cover" | "contain";
};

/** Slide historique permanent — mémoire institutionnelle du 30 mai 2026. */
const historicalSlide: Slide = {
  image: heroCathedral,
  title: "Revoir la prise de possession canonique",
  href: "/actualites/prise-de-possession-canonique-2026",
  archive: true,
  objectFit: "cover",
  objectPosition: "center",
};

const HeroSlider = () => {
  const { articles } = useHomeSliderArticles();
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(() => !document.hidden);
  const [ready, setReady] = useState("");
  useEffect(() => {
    const update = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);
  const [stopped, setStopped] = useState(() => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false);
  const [paused, setPaused] = useState(false);
  // Seules la diapositive affichée, la suivante et celles déjà vues chargent leur image :
  // inutile de télécharger toutes les photos du carrousel dès l'ouverture de la page.
  const [visited, setVisited] = useState<Set<number>>(() => new Set([0]));
  const touchStartX = useRef<number | null>(null);

  const slides: Slide[] = [
    ...articles.map((a) => ({
      image: a.image,
      badge: a.badge,
      title: a.title,
      meta: a.meta ?? a.date,
      href: `/actualites/${a.slug}`,
      objectPosition: a.slideObjectPosition,
      objectFit: a.slideObjectFit ?? ("cover" as const),
    })),
    historicalSlide,
  ];

  useEffect(() => {
    if (index > slides.length - 1) setIndex(0);
  }, [slides.length, index]);

  useEffect(() => {
    setVisited((prev) => (prev.has(index) ? prev : new Set(prev).add(index)));
  }, [index]);

  useEffect(() => {
    if (!visible || stopped || paused || slides.length <= 1) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), 7000);
    return () => clearInterval(id);
  }, [visible, stopped, paused, slides.length]);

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
      className="relative w-full h-[55vh] min-h-[450px] md:h-[75vh] md:min-h-[650px] md:max-h-[850px] overflow-hidden pt-28 md:pt-32 lg:pt-36 bg-navy-dark"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      aria-label="Actualités à la une" aria-roledescription="carrousel"
      onFocus={(event) => { if (!event.target.closest("[data-rotation]")) setStopped(true); }}
    >
      {slides.length > 1 && (
        <button type="button" data-rotation onClick={() => setStopped(value => !value)}
          className="absolute bottom-4 right-4 z-30 rounded-full bg-navy-dark px-3 py-2 text-xs text-white"
          aria-label={stopped ? "Lecture du carrousel" : "Pause du carrousel"}>
          {stopped ? "Lecture" : "Pause"}
        </button>
      )}
      {/* Gold top line */}
      <div className="absolute top-0 left-0 right-0 h-1 gold-gradient opacity-80 z-30" />

      {slides.map((slide, i) => {
        const active = i === index;
        const isContain = slide.objectFit === "contain";
        const preloadNext = visible && ready === slides[index]?.image && i === (index + 1) % slides.length;
        const shouldLoad = active || preloadNext || visited.has(i);
        return (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-[1400ms] ease-out ${
              active ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
            aria-hidden={!active}
            ref={node => { if (node) node.inert = !active; }}
          >
            {shouldLoad && isContain && (
              <div
                className="absolute inset-0 bg-center bg-cover scale-110 blur-2xl opacity-60"
                style={{ backgroundImage: `url(${slide.image})` }}
                aria-hidden
              />
            )}

            {shouldLoad && (
            <img
              src={slide.image}
              srcSet={slide.archive ? `${mobileCathedral} 800w, ${heroCathedral} 1920w` : undefined}
              sizes={slide.archive ? "100vw" : undefined}
              alt={slide.title}
              width={1920}
              height={1080}
              style={{
                objectFit: isContain ? "contain" : "cover",
                objectPosition: slide.objectPosition ?? "center center",
              }}
              className={`absolute inset-0 w-full h-full transition-transform duration-[8000ms] ease-out ${
                active && !isContain ? "scale-105" : "scale-100"
              }`}
              onLoad={() => { if (active) setReady(slide.image); }}
              loading={active ? "eager" : "lazy"}
              fetchPriority={active ? "high" : "low"}
              decoding="async"
            />
            )}

            {/* Dégradé institutionnel : latéral (lisibilité du texte) + bas (ancrage du contenu) */}
            <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/70 via-navy-dark/30 to-navy-dark/10" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/85 via-transparent to-navy-dark/20" />

            <div className="relative z-10 h-full flex items-end pb-20 md:pb-24 px-4 sm:px-8">
              <div className="max-w-3xl mx-auto md:mx-0 md:ml-[8%] text-center md:text-left">
                {slide.archive ? (
                  <>
                    <div className={`inline-block mb-4 px-4 py-1.5 rounded-full border border-gold-light/40 bg-gold/10 backdrop-blur-sm ${active ? "animate-fade-up" : ""}`}>
                      <span className="text-gold-light text-xs font-semibold tracking-[0.2em] uppercase">
                        Journée historique · 30 mai 2026
                      </span>
                    </div>
                    <h2 className={`text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-primary-foreground leading-tight mb-2 ${active ? "animate-fade-up-delay" : ""}`}>
                      Revoir la prise de possession canonique
                    </h2>
                    <p className={`text-gold-light text-base md:text-xl font-serif font-medium mb-6 ${active ? "animate-fade-up-delay" : ""}`}>
                      de Monseigneur Isaac Jogues Kodjo Agbéménya Gaglo
                    </p>

                    <div className={`flex flex-col sm:flex-row flex-wrap gap-3 justify-center md:justify-start ${active ? "animate-fade-up-delay-2" : ""}`}>
                      <Link
                        to="/prise-de-possession-canonique#live"
                        className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg gold-gradient text-navy-dark font-semibold text-sm tracking-wide hover:opacity-90 transition-opacity shadow-lg"
                      >
                        <Play className="w-4 h-4" fill="currentColor" />
                        Revoir la célébration
                      </Link>
                      <Link
                        to="/actualites/prise-de-possession-canonique-2026"
                        className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg border border-gold-light/40 text-primary-foreground font-medium text-sm tracking-wide hover:bg-gold/10 transition-colors"
                      >
                        <Newspaper className="w-4 h-4" />
                        Lire le compte rendu officiel
                      </Link>
                      <Link
                        to="/prise-de-possession-canonique#galerie"
                        className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg border border-gold-light/40 text-primary-foreground font-medium text-sm tracking-wide hover:bg-gold/10 transition-colors"
                      >
                        <Camera className="w-4 h-4" />
                        Galerie officielle
                      </Link>
                    </div>
                  </>
                ) : (
                  <>
                    {slide.badge && (
                      <div className={`inline-block mb-4 px-4 py-1.5 rounded-full border border-gold-light/40 bg-gold/10 backdrop-blur-sm ${active ? "animate-fade-up" : ""}`}>
                        <span className="text-gold-light text-xs font-semibold tracking-[0.2em] uppercase">
                          {slide.badge}
                        </span>
                      </div>
                    )}
                    <h2 className={`text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-primary-foreground leading-tight mb-3 ${active ? "animate-fade-up-delay" : ""}`}>
                      {slide.title}
                    </h2>
                    {slide.meta && (
                      <p className={`text-gold-light text-sm md:text-base font-medium tracking-wide mb-5 ${active ? "animate-fade-up-delay" : ""}`}>
                        {slide.meta}
                      </p>
                    )}

                    <div className={`flex flex-col sm:flex-row gap-3 justify-center md:justify-start ${active ? "animate-fade-up-delay-2" : ""}`}>
                      <Link
                        to={slide.href}
                        className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg gold-gradient text-navy-dark font-semibold text-sm tracking-wide hover:opacity-90 transition-opacity shadow-lg"
                      >
                        Lire l'actualité
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        );
      })}

      {slides.length > 1 && (
        <>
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

          <div className="absolute bottom-6 left-0 right-0 z-20 flex justify-center gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-current={i === index ? "true" : undefined}
                aria-label={`Afficher la diapositive ${i + 1}`}
                className={`relative before:absolute before:-inset-y-3 before:-inset-x-1 h-1.5 rounded-full transition-all duration-300 ${
                  i === index ? "w-10 gold-gradient" : "w-2 bg-primary-foreground/40 hover:bg-primary-foreground/70"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
};

export default HeroSlider;
