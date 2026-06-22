import { useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export type LightboxSlide = {
  url: string;
  title?: string | null;
  caption?: string | null;
};

interface Props {
  slides: LightboxSlide[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (i: number) => void;
}

/** Visionneuse plein écran réutilisable (photos). */
const Lightbox = ({ slides, index, onClose, onIndexChange }: Props) => {
  const open = index !== null && index >= 0 && index < slides.length;

  const prev = useCallback(() => {
    if (index === null) return;
    onIndexChange((index - 1 + slides.length) % slides.length);
  }, [index, slides.length, onIndexChange]);

  const next = useCallback(() => {
    if (index === null) return;
    onIndexChange((index + 1) % slides.length);
  }, [index, slides.length, onIndexChange]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose, prev, next]);

  if (!open || index === null) return null;
  const slide = slides[index];

  return (
    <div
      className="fixed inset-0 z-[200] bg-navy-dark/95 backdrop-blur-sm flex items-center justify-center animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <button
        onClick={onClose}
        aria-label="Fermer"
        className="absolute top-4 right-4 w-11 h-11 inline-flex items-center justify-center rounded-full bg-ivory/10 text-primary-foreground hover:bg-ivory/20 transition-colors"
      >
        <X className="w-6 h-6" />
      </button>

      {slides.length > 1 && (
        <>
          <button
            onClick={(e) => { e.stopPropagation(); prev(); }}
            aria-label="Précédent"
            className="absolute left-3 md:left-6 w-11 h-11 inline-flex items-center justify-center rounded-full bg-ivory/10 text-primary-foreground hover:bg-ivory/20 transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); next(); }}
            aria-label="Suivant"
            className="absolute right-3 md:right-6 w-11 h-11 inline-flex items-center justify-center rounded-full bg-ivory/10 text-primary-foreground hover:bg-ivory/20 transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </>
      )}

      <figure
        className="max-w-[92vw] max-h-[88vh] flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={slide.url}
          alt={slide.title ?? slide.caption ?? ""}
          className="max-w-[92vw] max-h-[78vh] object-contain rounded-lg shadow-2xl"
        />
        {(slide.title || slide.caption) && (
          <figcaption className="mt-4 text-center text-primary-foreground/90 max-w-2xl px-4">
            {slide.title && <p className="font-serif text-lg">{slide.title}</p>}
            {slide.caption && (
              <p className="text-sm text-primary-foreground/70 mt-1">{slide.caption}</p>
            )}
          </figcaption>
        )}
        {slides.length > 1 && (
          <p className="mt-2 text-xs text-primary-foreground/50">
            {index + 1} / {slides.length}
          </p>
        )}
      </figure>
    </div>
  );
};

export default Lightbox;
