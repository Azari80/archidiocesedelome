import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Sparkles, X, ArrowRight } from "lucide-react";

const KEY = "adl-topbar-v1";

const TopAnnouncementBar = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const dismissed = typeof window !== "undefined" && localStorage.getItem(KEY) === "dismissed";
    setVisible(!dismissed);
    document.documentElement.style.setProperty("--topbar-h", dismissed ? "0px" : "40px");
    return () => { document.documentElement.style.setProperty("--topbar-h", "0px"); };
  }, []);

  const dismiss = () => {
    localStorage.setItem(KEY, "dismissed");
    document.documentElement.style.setProperty("--topbar-h", "0px");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[120] bg-navy-dark/95 backdrop-blur-xl border-b border-gold-light/25 text-primary-foreground animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 h-10 flex items-center justify-between gap-3 text-[11px] sm:text-xs">
        <div className="flex items-center gap-2 min-w-0">
          <Sparkles className="w-3.5 h-3.5 text-gold-light shrink-0" />
          <span className="truncate tracking-wide">
            Bienvenue sur le nouveau site officiel de l'Archidiocèse de Lomé
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Link
            to="/prise-de-possession-canonique"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full gold-gradient text-navy-dark font-semibold tracking-wider uppercase text-[10px] hover:opacity-90 transition-opacity"
          >
            Événement du 30 mai <ArrowRight className="w-3 h-3" />
          </Link>
          <button
            aria-label="Fermer"
            onClick={dismiss}
            className="w-7 h-7 inline-flex items-center justify-center rounded-full hover:bg-primary-foreground/10 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TopAnnouncementBar;
