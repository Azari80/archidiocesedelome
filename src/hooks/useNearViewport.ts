import { useEffect, useRef, useState } from "react";

/** Conserve les ancres dans le DOM et prépare la section avant son apparition. */
export function useNearViewport<T extends HTMLElement>(margin = 800) {
  const ref = useRef<T>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") {
      setReady(true);
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setReady(true);
        observer.disconnect();
      }
    }, { rootMargin: `${margin}px 0px` });
    observer.observe(element);
    return () => observer.disconnect();
  }, [margin]);
  return { ref, ready };
}
