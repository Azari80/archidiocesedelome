import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const BackButton = ({ className = "", label = "Retour" }: { className?: string; label?: string }) => {
  const navigate = useNavigate();
  return (
    <button
      type="button"
      onClick={() => (window.history.length > 1 ? navigate(-1) : navigate("/"))}
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gold-light/40 bg-ivory/80 backdrop-blur text-navy-dark text-sm font-medium hover:bg-gold/10 hover:border-gold-light/70 transition-colors ${className}`}
    >
      <ArrowLeft className="w-4 h-4" />
      {label}
    </button>
  );
};

export default BackButton;
