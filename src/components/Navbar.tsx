import { Suspense, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, ChevronRight, Search, Facebook, Youtube, Instagram, Mail, Phone, Heart } from "lucide-react";
import armoiries from "@/assets/armoiries-gaglo-160.webp";
import { lazyWithRetry } from "@/lib/lazyWithRetry";
import MegaMenuArchidiocese from "@/components/MegaMenuArchidiocese";
import MegaMenuMedia from "@/components/MegaMenuMedia";

type SubItem = { label: string; href: string; children?: SubItem[] };
type MenuItem = { label: string; href: string; children?: SubItem[]; highlight?: boolean };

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
          { label: "Annuaire du clergé", href: "/organisation/annuaire" },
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
  {
    label: "Centre Média",
    href: "/mediatheque",
    children: [
      { label: "Actualités", href: "/actualites" },
      { label: "Galerie Photos", href: "/galerie" },
      { label: "Vidéos", href: "/videos" },
      { label: "Documents", href: "/documents" },
      { label: "Médiathèque (vue globale)", href: "/mediatheque" },
    ],
  },
  { label: "Paroisses", href: "/paroisses" },
  { label: "Ressources", href: "/ressources" },
  { label: "Contribuer à la mission", href: "/contribuer", highlight: true },
];

const CLOSE_DELAY = 180;

const SearchDialog = lazyWithRetry(() => import("./SearchDialog"));

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [openSub, setOpenSub] = useState<string | null>(null);
  const [openNested, setOpenNested] = useState<string | null>(null);
  const [mobileSub, setMobileSub] = useState<string | null>(null);
  const [mobileNested, setMobileNested] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (!event.repeat) setSearchOpen((value) => !value);
      } else if (event.key === "Escape") { setSearchOpen(false); setOpen(false); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const subTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const nestedTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const location = useLocation();

  const isActive = (href: string) => {
    const path = href.split("#")[0];
    if (href === "/") return location.pathname === "/";
    if (path === "/") return false;
    return location.pathname === path || location.pathname.startsWith(path);
  };

  const clearSubTimer = () => { if (subTimer.current) { clearTimeout(subTimer.current); subTimer.current = null; } };
  const clearNestedTimer = () => { if (nestedTimer.current) { clearTimeout(nestedTimer.current); nestedTimer.current = null; } };
  const openSubMenu = (label: string) => { clearSubTimer(); setOpenSub(label); };
  const scheduleCloseSub = () => { clearSubTimer(); subTimer.current = setTimeout(() => { setOpenSub(null); setOpenNested(null); }, CLOSE_DELAY); };
  const openNestedMenu = (label: string) => { clearNestedTimer(); setOpenNested(label); };
  const scheduleCloseNested = () => { clearNestedTimer(); nestedTimer.current = setTimeout(() => { setOpenNested(null); }, CLOSE_DELAY); };
  const closeAllMenus = () => { clearSubTimer(); clearNestedTimer(); setOpenSub(null); setOpenNested(null); };

  const utilityBar = (
    <div className="bg-navy-dark text-primary-foreground/90 text-xs">
          <div className="max-w-7xl mx-auto px-4 h-9 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 md:gap-5">
              <Link to="/contact" aria-label="Nous joindre" className="inline-flex items-center gap-1.5 hover:text-gold-light transition-colors">
                <Mail className="w-3.5 h-3.5" /> <span className="hidden sm:inline">Nous joindre</span>
              </Link>
              <a href="tel:+22822212272" className="hidden md:inline-flex items-center gap-1.5 hover:text-gold-light transition-colors">
                <Phone className="w-3.5 h-3.5" /> +228 22 21 22 72
              </a>
              <Link to="/#medias" className="inline-flex items-center gap-1.5 hover:text-gold-light transition-colors">
                Médias
              </Link>
            </div>
            <div className="flex items-center gap-1.5">
              <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-7 h-7 inline-flex items-center justify-center rounded-full hover:text-gold-light hover:bg-primary-foreground/10 transition-colors">
                <Facebook className="w-3.5 h-3.5" />
              </a>
              <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="w-7 h-7 inline-flex items-center justify-center rounded-full hover:text-gold-light hover:bg-primary-foreground/10 transition-colors">
                <Youtube className="w-3.5 h-3.5" />
              </a>
              <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-7 h-7 inline-flex items-center justify-center rounded-full hover:text-gold-light hover:bg-primary-foreground/10 transition-colors">
                <Instagram className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
  );

  return (
    <>
      {searchOpen && (
        <Suspense fallback={<span role="status" className="fixed top-3 right-3 z-[200] rounded bg-ivory p-3">Chargement de la recherche…</span>}>
          <SearchDialog open onOpenChange={setSearchOpen} />
        </Suspense>
      )}
      <nav className="fixed left-0 right-0 z-[100] bg-ivory/90 backdrop-blur-xl border-b border-gold-light/30 shadow-[0_2px_20px_-8px_hsl(var(--gold)/0.15)]" style={{ top: "var(--topbar-h, 0px)" }}>
        <div className="hidden lg:block">{utilityBar}</div>
        <div className="max-w-7xl mx-auto px-2 sm:px-4 flex items-center justify-between h-16 md:h-[4.5rem] lg:h-20">
          {/* Logo — institutional medallion */}
          <Link to="/" className="flex items-center gap-1.5 sm:gap-3 md:gap-4 group" onClick={() => setOpen(false)}>
            <div className="relative shrink-0">
              <div className="absolute -inset-[2px] rounded-full bg-gradient-to-br from-gold via-gold-light to-gold-dark opacity-60 group-hover:opacity-90 transition-opacity blur-[1px]" />
              <div className="relative w-11 h-11 md:w-[3.25rem] md:h-[3.25rem] lg:w-14 lg:h-14 rounded-full bg-gradient-to-b from-ivory to-background ring-1 ring-gold-light/40 shadow-[inset_0_1px_2px_rgba(255,255,255,0.6),0_2px_8px_-2px_hsl(var(--gold)/0.25)] overflow-hidden flex items-center justify-center">
                <img
                  src={armoiries}
                  alt="Armoiries de Mgr Isaac Jogues Gaglo"
                  className="w-[88%] h-[88%] object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
            <div className="flex flex-col leading-tight">
              <span className="hidden md:block text-[9px] lg:text-[10px] font-semibold tracking-[0.3em] uppercase text-gold-dark mb-0.5">
                Église catholique
              </span>
              <span className="font-serif font-semibold text-navy-dark text-[15px] md:text-[16px] lg:text-[18px] tracking-wide leading-tight">
                Archidiocèse <span className="text-gold-dark">de Lomé</span>
              </span>
            </div>
          </Link>




          {/* Desktop menu */}
          <ul className="hidden lg:flex whitespace-nowrap items-center gap-0.5">
            {menuItems.map((item) => {
              const active = isActive(item.href) || item.children?.some((c) => isActive(c.href));
              const hasChildren = !!item.children?.length;
              if (item.highlight) {
                return (
                  <li key={item.label} className="ml-1 xl:ml-2">
                    <Link
                      to={item.href}
                      className="inline-flex items-center gap-1.5 px-3 xl:px-4 py-2 rounded-full gold-gradient text-navy-dark text-xs font-bold uppercase tracking-wider hover:opacity-90 transition-opacity shadow-sm"
                    >
                      <Heart className="w-3.5 h-3.5" /><span className="xl:hidden">Contribuer</span><span className="hidden xl:inline">{item.label}</span>
                    </Link>
                  </li>
                );
              }
              return (
                <li
                  key={item.label}
                  className="relative"
                  onKeyDown={(event) => {
                    if (event.key === "Escape" && openSub === item.label) {
                      event.currentTarget.querySelector("a")?.focus();
                      closeAllMenus();
                    }
                  }}
                  onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) closeAllMenus(); }}
                  onMouseEnter={() => hasChildren && openSubMenu(item.label)}
                  onMouseLeave={() => hasChildren && scheduleCloseSub()}
                >
                  <Link
                    to={item.href}
                    aria-expanded={hasChildren ? openSub === item.label : undefined}
                    onFocus={() => { if (hasChildren) openSubMenu(item.label); }}
                    className={`relative inline-flex items-center gap-1 px-1.5 xl:px-3 py-2 text-xs font-semibold tracking-wide xl:tracking-[0.12em] uppercase transition-colors ${
                      active ? "text-gold-dark" : "text-navy-dark/80 hover:text-gold-dark"
                    }`}
                  >
                    {item.label}
                    {hasChildren && <ChevronDown className="w-3 h-3 opacity-70" />}
                    <span
                      className={`absolute left-3 right-3 -bottom-0.5 h-px transition-all duration-300 ${
                        active ? "gold-gradient opacity-100" : "bg-gold-dark opacity-0 hover:opacity-100"
                      }`}
                    />
                  </Link>

                  {hasChildren && openSub === item.label && (
                    item.label === "Archidiocèse" ? (
                      <div
                        className="fixed left-1/2 -translate-x-1/2 top-[7rem] lg:top-[7.25rem] z-[110] animate-fade-in px-6"
                        style={{ width: "min(1280px, calc(100vw - 48px))" }}
                        onMouseEnter={() => openSubMenu(item.label)}
                        onMouseLeave={scheduleCloseSub}
                      >
                        <MegaMenuArchidiocese onNavigate={closeAllMenus} />
                      </div>
                    ) : item.label === "Centre Média" ? (
                      <div
                        className="fixed left-1/2 -translate-x-1/2 top-[7rem] lg:top-[7.25rem] z-[110] animate-fade-in px-6"
                        style={{ width: "min(1080px, calc(100vw - 48px))" }}
                        onMouseEnter={() => openSubMenu(item.label)}
                        onMouseLeave={scheduleCloseSub}
                      >
                        <MegaMenuMedia onNavigate={closeAllMenus} />
                      </div>
                    ) : (
                    <div
                      className="absolute left-0 top-full pt-2 min-w-[280px] z-[110] animate-fade-in"
                      onMouseEnter={openSubMenu.bind(null, item.label)}
                      onMouseLeave={scheduleCloseSub}
                    >
                      <div className="rounded-xl bg-ivory border border-gold-light/30 shadow-xl overflow-hidden py-2">
                        {item.children!.map((child) => {
                          const hasNested = !!child.children?.length;
                          return (
                            <div
                              key={child.label}
                              className="relative"
                              onMouseEnter={() => { clearSubTimer(); if (hasNested) openNestedMenu(child.label); else scheduleCloseNested(); }}
                              onMouseLeave={() => hasNested && scheduleCloseNested()}
                            >
                              <Link
                                to={child.href}
                                onFocus={() => { if (hasNested) openNestedMenu(child.label); else setOpenNested(null); }}
                                onClick={closeAllMenus}
                                className={`flex items-center justify-between gap-3 px-4 py-2.5 text-sm font-medium transition-colors ${
                                  isActive(child.href) || (hasNested && openNested === child.label)
                                    ? "text-gold-dark bg-gold/10"
                                    : "text-navy-dark/85 hover:text-gold-dark hover:bg-gold/5"
                                }`}
                              >
                                <span>{child.label}</span>
                                {hasNested && <ChevronRight className="w-3.5 h-3.5 opacity-70 shrink-0" />}
                              </Link>
                              {hasNested && openNested === child.label && (
                                <div
                                  className="absolute left-full top-0 pl-2 min-w-[300px] z-[120] animate-fade-in"
                                  onMouseEnter={() => { clearSubTimer(); openNestedMenu(child.label); }}
                                  onMouseLeave={scheduleCloseNested}
                                >
                                  <div className="rounded-xl bg-ivory border border-gold-light/30 shadow-xl overflow-hidden py-2">
                                    {child.children!.map((sub) => (
                                      <Link
                                        key={sub.label}
                                        to={sub.href}
                                        onClick={closeAllMenus}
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
                    )
                  )}
                </li>
              );
            })}
          </ul>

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
              className="lg:hidden shrink-0 px-2 h-10 inline-flex gap-1 items-center justify-center rounded-lg bg-navy-dark text-white font-semibold text-xs hover:text-gold-dark hover:bg-gold/10 transition-colors"
              aria-label="Menu" aria-expanded={open}
            >
              {open ? <X size={17} /> : <Menu size={17} />} Menu
            </button>
          </div>
        </div>

        <div className="lg:hidden flex h-9 items-stretch justify-evenly bg-navy-dark text-white text-xs sm:text-sm font-medium">
          {menuItems.filter(item => !item.highlight).map(item => (
            <Link key={item.href} to={item.href} onClick={() => setOpen(false)}
              className={`items-center px-1 hover:text-gold-light focus-visible:text-gold-light ${["Accueil", "Ressources"].includes(item.label) ? "hidden sm:flex" : "flex"}`}>
              {item.label === "Centre Média" ? "Médias" : item.label}
            </Link>
          ))}
        </div>
        {/* Mobile menu */}
        {open && (
          <div className="lg:hidden bg-ivory border-t border-gold-light/30 animate-fade-in max-h-[calc(100vh-7rem)] overflow-y-auto">
            {utilityBar}
            <ul className="px-4 py-4 space-y-1">
              {menuItems.map((item) => {
                const hasChildren = !!item.children?.length;
                const subOpen = mobileSub === item.label;
                return (
                  <li key={item.label}>
                    <div className="flex items-center">
                      <Link
                        to={item.href}
                        onClick={() => setOpen(false)}
                        className={`flex-1 block px-4 py-3 rounded-lg text-sm font-semibold uppercase tracking-wider transition-colors ${
                          item.highlight ? "bg-gold/15 text-gold-dark" : "text-navy-dark/85 hover:text-gold-dark hover:bg-gold/5"
                        }`}
                      >
                        {item.label}
                      </Link>
                      {hasChildren && (
                        <button
                          aria-expanded={subOpen} aria-label={subOpen ? "Fermer" : "Ouvrir"}
                          onClick={() => setMobileSub(subOpen ? null : item.label)}
                          className="w-10 h-10 inline-flex items-center justify-center rounded-full text-navy-dark/70 hover:text-gold-dark hover:bg-gold/10 transition-colors"
                        >
                          <ChevronDown className={`w-4 h-4 transition-transform ${subOpen ? "rotate-180" : ""}`} />
                        </button>
                      )}
                    </div>
                    {hasChildren && subOpen && (
                      <ul className="ml-4 mt-1 mb-2 border-l-2 border-gold-light/30 pl-3 space-y-1">
                        {item.children!.map((child) => {
                          const hasNested = !!child.children?.length;
                          const nestedOpen = mobileNested === child.label;
                          return (
                            <li key={child.label}>
                              <div className="flex items-center">
                                <Link
                                  to={child.href}
                                  onClick={() => setOpen(false)}
                                  className="flex-1 block px-3 py-2 rounded text-xs font-medium text-navy-dark/80 hover:text-gold-dark hover:bg-gold/5 transition-colors"
                                >
                                  {child.label}
                                </Link>
                                {hasNested && (
                                  <button
                                    aria-expanded={nestedOpen} aria-label={nestedOpen ? "Fermer" : "Ouvrir"}
                                    onClick={() => setMobileNested(nestedOpen ? null : child.label)}
                                    className="w-9 h-9 inline-flex items-center justify-center rounded-full text-navy-dark/60 hover:text-gold-dark hover:bg-gold/10 transition-colors"
                                  >
                                    <ChevronDown className={`w-3.5 h-3.5 transition-transform ${nestedOpen ? "rotate-180" : ""}`} />
                                  </button>
                                )}
                              </div>
                              {hasNested && nestedOpen && (
                                <ul className="ml-3 mt-1 mb-1 border-l border-gold-light/20 pl-3 space-y-0.5">
                                  {child.children!.map((sub) => (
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
                          );
                        })}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
