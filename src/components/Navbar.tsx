import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import armoiries from "@/assets/armoiries-gaglo.jpg";

const menuItems = [
  { label: "Accueil", href: "/" },
  { label: "L'Archidiocèse", href: "/#archidiocese" },
  { label: "Archevêque", href: "/archeveque-de-lome" },
  { label: "Actualités", href: "/#actualites" },
  { label: "Agenda", href: "/#agenda" },
  { label: "Paroisses", href: "/paroisses" },
  { label: "Médias", href: "/#medias" },
  { label: "Contact", href: "/#contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-navy-dark/90 backdrop-blur-md border-b border-gold-light/10">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-14 md:h-16">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <img
            src={armoiries}
            alt="Armoiries de Mgr Isaac Jogues Gaglo"
            className="w-8 h-8 md:w-9 md:h-9 object-contain rounded-sm"
          />
          <span className="text-primary-foreground font-serif font-bold text-sm md:text-base tracking-wide">
            Archidiocèse de Lomé
          </span>
        </Link>

        {/* Desktop menu */}
        <ul className="hidden lg:flex items-center gap-1">
          {menuItems.map((item) => {
            const active = location.pathname === item.href || (item.href !== "/" && location.pathname.startsWith(item.href.split("#")[0]) && item.href.split("#")[0] !== "/");
            return (
              <li key={item.label}>
                <Link
                  to={item.href}
                  className={`px-3 py-2 rounded-md text-xs font-medium tracking-wide uppercase transition-colors ${
                    active
                      ? "text-gold-light bg-gold/10"
                      : "text-primary-foreground/70 hover:text-gold-light hover:bg-gold/5"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-primary-foreground/80 hover:text-gold-light transition-colors"
          aria-label="Menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-navy-dark/95 backdrop-blur-md border-t border-gold-light/10 animate-fade-in">
          <ul className="px-4 py-4 space-y-1">
            {menuItems.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.href}
                  onClick={() => setOpen(false)}
                  className="block px-4 py-3 rounded-lg text-sm font-medium text-primary-foreground/80 hover:text-gold-light hover:bg-gold/5 transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
