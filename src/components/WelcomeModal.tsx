import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Radio, ArrowRight } from "lucide-react";

const KEY = "adl-welcome-v1";

const WelcomeModal = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (localStorage.getItem(KEY) === "seen") return;
    const t = setTimeout(() => setOpen(true), 1500);
    return () => clearTimeout(t);
  }, []);

  const close = () => { localStorage.setItem(KEY, "seen"); setOpen(false); };

  return (
    <Dialog open={open} onOpenChange={(v) => { if (!v) close(); }}>
      <DialogContent className="max-w-md border-gold-light/40 bg-ivory">
        <div className="flex justify-center mb-2">
          <div className="px-3 py-1 rounded-full gold-gradient text-navy-dark text-[10px] font-bold tracking-[0.2em] uppercase">
            Nouveau portail officiel
          </div>
        </div>
        <DialogHeader>
          <DialogTitle className="text-center text-navy-dark font-serif text-2xl">
            Le nouveau site officiel de l'Archidiocèse de Lomé est en ligne
          </DialogTitle>
          <DialogDescription className="text-center text-navy-dark/70 pt-2">
            Découvrez le portail institutionnel et suivez en direct la prise de possession
            canonique de Monseigneur Isaac Jogues Gaglo.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col sm:flex-row gap-3 mt-4">
          <Link
            to="/prise-de-possession-canonique"
            onClick={close}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg gold-gradient text-navy-dark text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            Découvrir <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/prise-de-possession-canonique#live"
            onClick={close}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[hsl(0_70%_42%)] text-white text-sm font-semibold hover:bg-[hsl(0_70%_36%)] transition-colors"
          >
            <Radio className="w-4 h-4" /> Suivre le direct
          </Link>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default WelcomeModal;
