import { Facebook, Youtube } from "lucide-react";

function TikTok() {
  return <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
    <path d="M13 2h3.6c.35 3.2 2.18 5.22 5.4 5.55v3.64a9.63 9.63 0 0 1-5.4-1.78v6.47a7.08 7.08 0 1 1-8.1-7.01v3.74a3.46 3.46 0 1 0 4.5 3.29V2Z"/>
  </svg>;
}

// Les liens de la cathédrale sont provisoires. Le lecteur des célébrations reste indépendant.
const channels = [
  { label: "TikTok de l’Archidiocèse de Lomé", title: "TikTok", Icon: TikTok,
    href: "https://www.tiktok.com/@archidiocse.de.lome?is_from_webapp=1&sender_device=pc" },
  { label: "Facebook de la cathédrale de Lomé", title: "Facebook", Icon: Facebook,
    href: "https://www.facebook.com/Cathedrale.de.lome" },
  { label: "Vidéo YouTube de la cathédrale de Lomé", title: "YouTube", Icon: Youtube,
    href: "https://www.youtube.com/live/GwLd7x4-YWs?si=5nuISXWaCMhqxcGW" },
];

export default function SocialLinks({ compact = false }: { compact?: boolean }) {
  return (
    <div role="group" aria-label="Réseaux sociaux" className={compact ? "flex items-center gap-1" : "mb-6"}>
      {!compact && <h3 className="font-serif text-lg font-bold mb-2">Suivre la vie diocésaine</h3>}
      {channels.map(({ label, title, Icon, href }, index) => (
        <a key={title} href={href} aria-label={label + " (nouvel onglet)"} title={label}
          target="_blank" rel="noopener noreferrer"
          className={'flex items-center rounded-lg transition-colors hover:bg-white/10 hover:text-gold-light focus-visible:ring-2 focus-visible:ring-gold-light ' +
            (compact ? 'justify-center w-10 h-11 lg:w-9 lg:h-9' : 'min-h-11 gap-3 text-sm text-white/90')}>
          <span className={compact ? '' : 'grid place-items-center h-9 w-9 rounded-full border border-gold-light/40 text-gold-light'}>
            <Icon size={17} aria-hidden="true"/>
          </span>
          {!compact && <span>{title} <span className="text-white/75">· {index === 0 ? 'Archidiocèse' : 'Cathédrale'}</span></span>}
        </a>
      ))}
    </div>
  );
}
