const Footer = () => {
  return (
    <footer className="bg-navy-dark text-primary-foreground py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h3 className="font-serif text-xl font-bold mb-2">Archidiocèse de Lomé</h3>
          <div className="w-12 h-0.5 gold-gradient mx-auto mb-4" />
          <p className="text-primary-foreground/60 text-sm max-w-md mx-auto">
            Site officiel de l'Archidiocèse de Lomé — Terre de foi, de communion et de mission.
          </p>
        </div>

        <div className="border-t border-primary-foreground/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-primary-foreground/40">
          <p>© 2026 Archidiocèse de Lomé. Tous droits réservés.</p>
          <p>
            Conçu avec soin par{" "}
            <a
              href="https://www.web-geny.com"
              target="_blank"
              rel="noopener noreferrer"
              className="gold-text font-semibold hover:underline"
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
