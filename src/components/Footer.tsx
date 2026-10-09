import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Globe, Clock, Facebook, Youtube, ArrowRight } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-navy-dark text-primary-foreground relative">
      <div className="absolute top-0 left-0 right-0 h-px gold-gradient opacity-60" />

      {/* Main grid */}
      <div className="max-w-7xl mx-auto px-4 py-14 md:py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Identity & address */}
        <div>
          <h3 className="font-serif text-lg font-bold mb-2">Archidiocèse de Lomé</h3>
          <div className="w-10 h-0.5 gold-gradient mb-4" />
          <p className="text-primary-foreground/65 text-sm leading-relaxed mb-4">
            Site officiel de l'Archidiocèse de Lomé — Terre de foi, de communion et de mission.
          </p>
          <div className="flex items-start gap-2.5 text-sm text-primary-foreground/75">
            <MapPin className="w-4 h-4 mt-0.5 text-gold-light shrink-0" />
            <span>
              561 rue Aniko Palako (Brother home)<br />
              1 BP 348 LOMÉ — TOGO
            </span>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-serif text-lg font-bold mb-2">Contact</h3>
          <div className="w-10 h-0.5 gold-gradient mb-4" />
          <ul className="space-y-3 text-sm text-primary-foreground/75">
            <li className="flex items-start gap-2.5">
              <Phone className="w-4 h-4 mt-0.5 text-gold-light shrink-0" />
              <div className="space-y-0.5">
                <a href="tel:+22822212272" className="block hover:text-gold-light transition-colors">(00228) 22 21 22 72</a>
                <a href="tel:+22822218200" className="block hover:text-gold-light transition-colors">(00228) 22 21 82 00</a>
                <a href="tel:+22897025010" className="block hover:text-gold-light transition-colors">(00228) 97 02 50 10</a>
              </div>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-gold-light shrink-0" />
              <a href="mailto:archlom@yahoo.fr" className="hover:text-gold-light transition-colors break-all">archlom@yahoo.fr</a>
            </li>
            <li className="flex items-center gap-2.5">
              <Globe className="w-4 h-4 text-gold-light shrink-0" />
              <a href="https://www.archidiocesedelome.tg" target="_blank" rel="noopener noreferrer" className="hover:text-gold-light transition-colors">www.archidiocesedelome.tg</a>
            </li>
          </ul>
        </div>

        {/* Liens rapides */}
        <div>
          <h3 className="font-serif text-lg font-bold mb-2">Liens rapides</h3>
          <div className="w-10 h-0.5 gold-gradient mb-4" />
          <ul className="space-y-2 text-sm text-primary-foreground/75">
            {[
              { l: "Archevêque", h: "/archeveque-de-lome" },
              { l: "Coin de l'Archevêque", h: "/archeveque/coin" },
              { l: "Paroisses", h: "/paroisses" },
              { l: "Sacrements", h: "/sacrements" },
              { l: "Services diocésains", h: "/archidiocese/services" },
              { l: "Centre Média", h: "/actualites" },
              { l: "Contact", h: "/contact" },
            ].map((it) => (
              <li key={it.h}>
                <Link to={it.h} className="inline-flex items-center gap-1.5 hover:text-gold-light transition-colors group">
                  <ArrowRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all text-gold-light" />
                  {it.l}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Horaires + réseaux + map */}
        <div>
          <h3 className="font-serif text-lg font-bold mb-2">Horaires</h3>
          <div className="w-10 h-0.5 gold-gradient mb-4" />
          <div className="flex items-start gap-2.5 text-sm text-primary-foreground/75 mb-5">
            <Clock className="w-4 h-4 mt-0.5 text-gold-light shrink-0" />
            <div>
              <p className="font-medium text-primary-foreground/90">Lundi – Vendredi</p>
              <p>08h00 – 12h00</p>
              <p>15h00 – 17h00</p>
            </div>
          </div>

          <div className="flex items-center gap-3 mb-5">
            <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-9 h-9 rounded-full border border-primary-foreground/15 flex items-center justify-center hover:border-gold-light hover:text-gold-light transition-colors">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="w-9 h-9 rounded-full border border-primary-foreground/15 flex items-center justify-center hover:border-gold-light hover:text-gold-light transition-colors">
              <Youtube className="w-4 h-4" />
            </a>
          </div>

          <div className="rounded-xl overflow-hidden border border-primary-foreground/10 shadow-lg">
            <iframe
              title="Localisation Archevêché de Lomé"
              src="https://www.google.com/maps?q=Archev%C3%AAch%C3%A9+de+Lom%C3%A9,+Togo&output=embed"
              className="w-full h-40 md:h-44"
              style={{ border: 0, filter: "grayscale(20%) contrast(1.05)" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-primary-foreground/50">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <p>© {new Date().getFullYear()} Archidiocèse de Lomé. Tous droits réservés.</p>
            <Link to="/confidentialite" className="hover:text-gold-light transition-colors">Politique de confidentialité</Link>
            <span aria-hidden="true">•</span>
            <Link to="/conditions-utilisation" className="hover:text-gold-light transition-colors">Conditions d'utilisation</Link>
          </div>
          <p>
            Conçu avec soin par{" "}
            <a
              href="https://www.web-geny.com"
              target="_blank"
              rel="noopener noreferrer"
              className="gold-text font-semibold hover:opacity-80 transition-opacity"
            >
              WEBGENY
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
