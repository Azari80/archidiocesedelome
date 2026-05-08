import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, ChevronRight, Search } from "lucide-react";
import armoiries from "@/assets/armoiries-gaglo.jpg";
import SearchDialog from "@/components/SearchDialog";

type SubItem = { label: string; href: string; children?: SubItem[] };
type MenuItem = { label: string; href: string; children?: SubItem[] };

const menuItems: MenuItem[] = [
  { label: "Accueil", href: "/" },
  {
    label: "Archidiocèse",
    href: "/archidiocese/histoire",
    children: [
      { label: "Histoire", href: "/archidiocese/histoire" },
      { label: "Archevêque", href: "/archeveque-de-lome" },
      { label: "Coin de l'Archevêque", href: "/archeveque/coin" },
      {
        label: "Organisation",
        href: "/archidiocese/organisation",
        children: [
          { label: "Curie diocésaine", href: "/organisation/curie" },
          { label: "Conseil presbytéral", href: "/organisation/conseil-presbyteral" },
          { label: "Office de la Liturgie", href: "/organisation/office-liturgie" },
          { label: "Conseil pour les Affaires Économiques (CDAE)", href: "/organisation/cdae" },
        ],
      },
      {
        label: "Services diocésains",
        href: "/archidiocese/services",
        children: [
          { label: "Tous les services", href: "/archidiocese/services" },
          { label: "Services administratifs", href: "/services/administratifs" },
          { label: "Communications", href: "/services/communications" },
          { label: "Service du droit", href: "/services/droit" },
          { label: "Catéchèse", href: "/services/catechese" },
          { label: "Pastorale de la famille", href: "/services/pastorale-famille" },
          { label: "Jeunes prêtres", href: "/services/jeunes-pretres" },
          { label: "Pastorale des jeunes", href: "/services/pastorale-jeunes" },
          { label: "Pastorale de la santé", href: "/services/sante" },
          { label: "Liturgie & musique sacrée", href: "/services/liturgie" },
          { label: "OCDI / Développement Humain Intégral", href: "/services/ocdi" },
          { label: "Enseignement catholique", href: "/services/enseignement" },
          { label: "Pastorale des vocations", href: "/services/vocations" },
          { label: "Prêtres en mission à l'étranger", href: "/services/missions" },
          { label: "Secrétariats généraux & institutions", href: "/services/secretariats" },
          { label: "Œuvres diocésaines", href: "/services/oeuvres" },
        ],
      },
      { label: "Œuvres, Aumôneries & Institutions", href: "/oeuvres-aumoneries-institutions" },
      { label: "Nominations", href: "/archidiocese/nominations" },
    ],
  },
  { label: "Agenda", href: "/#agenda" },
  { label: "Actualités", href: "/#actualites" },
  { label: "Paroisses", href: "/paroisses" },
  { label: "Médias", href: "/#medias" },
  { label: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [openSub, setOpenSub] = useState<string | null>(null);
  const [openNested, setOpenNested] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  const isActive = (href: string) => {
    const path = href.split("#")[0];
    if (href === "/") return location.pathname === "/";
    if (path === "/") return false;
    return location.pathname === path || location.pathname.startsWith(path);
  };

  return (
    <>
    <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    <nav className="fixed top-0 left-0 right-0 z-50 bg-ivory/85 backdrop-blur-xl border-b border-gold-light/30 shadow-[0_2px_20px_-8px_hsl(var(--gold)/0.15)]">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-20 md:h-24 lg:h-28">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 md:gap-4 group" onClick={() => setOpen(false)}>
          <img
            src={armoiries}
            alt="Armoiries de Mgr Isaac Jogues Gaglo"
            className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 object-contain rounded-sm transition-transform group-hover:scale-105"
          />
          <span className="text-navy-dark font-serif font-bold text-base md:text-lg lg:text-xl tracking-wide leading-tight">
            Archidiocèse<br className="md:hidden" />
            <span className="md:ml-1">de Lomé</span>
          </span>
        </Link>

        {/* Desktop menu */}
        <ul className="hidden lg:flex items-center gap-1">
          {menuItems.map((item) => {
            const active = isActive(item.href) || item.children?.some((c) => isActive(c.href));
            const hasChildren = !!item.children?.length;
            return (
              <li
                key={item.label}
                className="relative group"
                onMouseEnter={() => hasChildren && setOpenSub(item.label)}
                onMouseLeave={() => {
                  if (hasChildren) {
                    setOpenSub(null);
                    setOpenNested(null);
                  }
                }}
              >
                <Link
                  to={item.href}
                  className={`relative inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold tracking-[0.12em] uppercase transition-colors ${
                    active ? "text-gold-dark" : "text-navy-dark/80 hover:text-gold-dark"
                  }`}
                >
                  {item.label}
                  {hasChildren && <ChevronDown className="w-3 h-3 opacity-70" />}
                  <span
                    className={`absolute left-3 right-3 -bottom-0.5 h-px transition-all duration-300 ${
                      active ? "gold-gradient opacity-100" : "bg-gold-dark opacity-0 group-hover:opacity-100"
                    }`}
                  />
                </Link>

                {hasChildren && openSub === item.label && (
                  <div className="absolute left-0 top-full pt-2 min-w-[260px] z-40 animate-fade-in">
                    <div className="rounded-xl bg-ivory border border-gold-light/30 shadow-xl overflow-hidden py-2">
                      {item.children!.map((child) => {
                        const hasNested = !!child.children?.length;
                        return (
                          <div
                            key={child.label}
                            className="relative"
                            onMouseEnter={() => hasNested && setOpenNested(child.label)}
                            onMouseLeave={() => hasNested && setOpenNested(null)}
                          >
                            <Link
                              to={child.href}
                              onClick={() => {
                                setOpenSub(null);
                                setOpenNested(null);
                              }}
                              className={`flex items-center justify-between px-4 py-2.5 text-sm font-medium transition-colors ${
                                isActive(child.href)
                                  ? "text-gold-dark bg-gold/10"
                                  : "text-navy-dark/85 hover:text-gold-dark hover:bg-gold/5"
                              }`}
                            >
                              <span>{child.label}</span>
                              {hasNested && <ChevronRight className="w-3.5 h-3.5 opacity-60" />}
                            </Link>
                            {hasNested && openNested === child.label && (
                              <div className="absolute left-full top-0 pl-1 min-w-[260px] z-50">
                                <div className="rounded-xl bg-ivory border border-gold-light/30 shadow-xl overflow-hidden py-2">
                                  {child.children!.map((sub) => (
                                    <Link
                                      key={sub.label}
                                      to={sub.href}
                                      onClick={() => {
                                        setOpenSub(null);
                                        setOpenNested(null);
                                      }}
                                      className={`block px-4 py-2.5 text-sm transition-colors ${
                                        isActive(sub.href)
                                          ? "text-gold-dark bg-gold/10"
                                          : "text-navy-dark/85 hover:text-gold-dark hover:bg-gold/5"
                                      }`}
                                    >
                                      {sub.label}
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        {/* Right actions */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setSearchOpen(true)}
            aria-label="Rechercher"
            className="w-10 h-10 inline-flex items-center justify-center rounded-full text-navy-dark/75 hover:text-gold-dark hover:bg-gold/10 transition-colors"
          >
            <Search className="w-5 h-5" />
          </button>
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden w-10 h-10 inline-flex items-center justify-center rounded-full text-navy-dark/80 hover:text-gold-dark hover:bg-gold/10 transition-colors"
            aria-label="Menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-ivory border-t border-gold-light/30 animate-fade-in max-h-[calc(100vh-4rem)] overflow-y-auto">
          <ul className="px-4 py-4 space-y-1">
            {menuItems.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.href}
                  onClick={() => setOpen(false)}
                  className="block px-4 py-3 rounded-lg text-sm font-semibold uppercase tracking-wider text-navy-dark/85 hover:text-gold-dark hover:bg-gold/5 transition-colors"
                >
                  {item.label}
                </Link>
                {item.children && (
                  <ul className="ml-4 mt-1 mb-2 border-l-2 border-gold-light/30 pl-3 space-y-1">
                    {item.children.map((child) => (
                      <li key={child.label}>
                        <Link
                          to={child.href}
                          onClick={() => setOpen(false)}
                          className="block px-3 py-2 rounded text-xs font-medium text-navy-dark/80 hover:text-gold-dark hover:bg-gold/5 transition-colors"
                        >
                          {child.label}
                        </Link>
                        {child.children && (
                          <ul className="ml-3 mt-1 mb-1 border-l border-gold-light/20 pl-3 space-y-0.5">
                            {child.children.map((sub) => (
                              <li key={sub.label}>
                                <Link
                                  to={sub.href}
                                  onClick={() => setOpen(false)}
                                  className="block px-2 py-1.5 rounded text-xs text-navy-dark/65 hover:text-gold-dark hover:bg-gold/5 transition-colors"
                                >
                                  {sub.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
    </>
  );
};

export default Navbar;
