import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowLeft, Play, Pause } from "lucide-react";
import type { Article } from "@/data/articles";
import cathedral from "@/assets/hero-cathedral.webp";

export default function HeroSlider({ slides }: { slides: Article[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [hover, setHover] = useState(false);
  const touch = useRef<number | null>(null);
  const count = slides.length;
  const active = index % Math.max(1, count);
  const story = slides[active];
  function move(to: number) {
    setPaused(true);
    setIndex((to + count) % count);
  }
  useEffect(() => {
    if (count < 2 || paused || hover) return;
    const timer = setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % count);
    }, 9000);
    return () => clearInterval(timer);
  }, [count, paused, hover]);
  return (
    <section
      id="a-la-une"
      className="edition"
      aria-label="À la une"
      aria-roledescription="carrousel"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={(e) => {
        if (e.target.matches(":focus-visible")) setPaused(true);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") move(active - 1);
        if (e.key === "ArrowRight") move(active + 1);
      }}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (count > 1 && touch.current !== null) {
          const delta = touch.current - e.changedTouches[0].clientX;
          if (Math.abs(delta) > 55) move(active + Math.sign(delta));
        }
        touch.current = null;
      }}
    >
      <img
        key={story?.slug}
        className="edition-photo"
        src={story?.image || cathedral}
        alt=""
        fetchPriority="high"
        style={{
          objectPosition: story?.slideObjectPosition || "12% center",
          objectFit: story?.slideObjectFit || "cover",
        }}
        onError={(e) => {
          if (!e.currentTarget.src.endsWith(cathedral))
            e.currentTarget.src = cathedral;
        }}
      />
      <div className="edition-inner">
        <div aria-live={paused ? "polite" : "off"}>
          <p className="rubric">
            {story?.category || "Église catholique au Togo"}
          </p>
          <h2>{story?.title || "Archidiocèse de Lomé"}</h2>
          <p className="mb-6 text-sm text-white/90">{story?.date}</p>
          <Link
            className="edition-link"
            to={story ? "/actualites/" + story.slug : "/paroisses"}
          >
            {story ? "Lire l’article" : "Découvrir les paroisses"}{" "}
            <ArrowRight size={17} />
          </Link>
        </div>
        {count > 1 && (
          <div className="edition-controls">
            <button
              aria-label="Article précédent"
              onClick={() => move(active - 1)}
            >
              <ArrowLeft />
            </button>
            <span>0{active + 1}</span>
            {slides.map((s, i) => (
              <button
                key={s.slug}
                aria-label={"Afficher " + s.title}
                className="marker"
                aria-current={i === active}
                onClick={() => move(i)}
              />
            ))}
            <span>0{count}</span>
            <button
              aria-label="Article suivant"
              onClick={() => move(active + 1)}
            >
              <ArrowRight />
            </button>
            <button
              aria-label={
                paused ? "Lancer le défilement" : "Suspendre le défilement"
              }
              onClick={() => setPaused(!paused)}
            >
              {paused ? <Play /> : <Pause />}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
