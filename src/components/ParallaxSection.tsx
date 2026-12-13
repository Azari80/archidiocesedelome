import { useEffect, useRef, useState } from "react";
import parallaxBg from "@/assets/parallax-spiritual.webp";

type Props = {
  quote?: string;
  reference?: string;
  image?: string;
  height?: "sm" | "md" | "lg";
};

const ParallaxSection = ({
  quote = "Je suis avec vous tous les jours, jusqu'à la fin du monde.",
  reference = "— Matthieu 28, 20",
  image = parallaxBg,
  height = "md",
}: Props) => {
  // Smaller and more readable on mobile, generous on desktop
  const heightClass =
    height === "sm"
      ? "h-40 sm:h-56 md:h-64"
      : height === "lg"
      ? "h-72 sm:h-96 md:h-[28rem]"
      : "h-56 sm:h-72 md:h-80";

  const ref = useRef<HTMLDivElement>(null);
  const [nearby, setNearby] = useState(false);
  useEffect(() => {
    if (!ref.current || typeof IntersectionObserver === "undefined") {
      setNearby(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setNearby(entry.isIntersecting), { rootMargin: "600px" });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  const [offset, setOffset] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Lightweight JS parallax on mobile (iOS does not support background-attachment: fixed reliably)
  useEffect(() => {
    if (!isMobile || !nearby) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const vh = window.innerHeight;
        // -1 (fully below) → 1 (fully above). Scale to a soft 18% movement.
        const progress = (rect.top + rect.height / 2 - vh / 2) / (vh + rect.height / 2);
        setOffset(-progress * 18);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [isMobile, nearby]);

  return (
    <section
      ref={ref}
      className={`relative ${heightClass} overflow-hidden flex items-center justify-center`}
    >
      {/* Background image — fixed on desktop, JS-parallax on mobile */}
      <div
        className={`absolute inset-x-0 -top-8 -bottom-8 bg-center bg-cover ${
          isMobile ? "" : "md:bg-fixed"
        }`}
        style={{
          backgroundImage: nearby ? `url(${image})` : undefined,
          transform: isMobile ? `translate3d(0, ${offset}%, 0)` : undefined,
          willChange: isMobile ? "transform" : undefined,
        }}
        aria-hidden
      />

      {/* Stronger contrast on mobile to keep text crisp over busy imagery */}
      <div className="absolute inset-0 bg-navy-dark/75 md:bg-navy-dark/65" />

      {/* Subtle gold lines for elegance */}
      <div className="absolute top-0 left-0 right-0 h-px gold-gradient opacity-60" />
      <div className="absolute bottom-0 left-0 right-0 h-px gold-gradient opacity-60" />

      <div className="relative z-10 text-center px-5 max-w-3xl">
        <p className="font-serif text-lg sm:text-xl md:text-3xl text-primary-foreground italic leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]">
          « {quote} »
        </p>
        <p className="text-gold-light text-xs sm:text-sm mt-3 sm:mt-4 tracking-wider">
          {reference}
        </p>
      </div>
    </section>
  );
};

export default ParallaxSection;
