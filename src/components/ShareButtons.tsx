import { useState } from "react";
import { Facebook, Twitter, MessageCircle, Link2, Check } from "lucide-react";

type ShareButtonsProps = {
  title?: string;
  className?: string;
};

/** Boutons de partage réseaux sociaux pour la page courante. */
const ShareButtons = ({ title = "", className = "" }: ShareButtonsProps) => {
  const [copied, setCopied] = useState(false);
  const url = typeof window !== "undefined" ? window.location.href : "";
  const encUrl = encodeURIComponent(url);
  const encTitle = encodeURIComponent(title);

  const links = [
    {
      label: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encUrl}`,
      Icon: Facebook,
    },
    {
      label: "X (Twitter)",
      href: `https://twitter.com/intent/tweet?url=${encUrl}&text=${encTitle}`,
      Icon: Twitter,
    },
    {
      label: "WhatsApp",
      href: `https://wa.me/?text=${encTitle}%20${encUrl}`,
      Icon: MessageCircle,
    },
  ];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  };

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground mr-1">
        Partager
      </span>
      {links.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Partager sur ${label}`}
          className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-border bg-card text-foreground hover:bg-gold/10 hover:border-gold-light transition-colors"
        >
          <Icon className="w-4 h-4" />
        </a>
      ))}
      <button
        type="button"
        onClick={copy}
        aria-label="Copier le lien"
        className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-border bg-card text-foreground hover:bg-gold/10 hover:border-gold-light transition-colors"
      >
        {copied ? <Check className="w-4 h-4 text-gold-dark" /> : <Link2 className="w-4 h-4" />}
      </button>
    </div>
  );
};

export default ShareButtons;
