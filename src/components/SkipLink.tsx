/**
 * Lien d'évitement : permet aux personnes naviguant au clavier ou avec un lecteur d'écran
 * de passer directement au contenu, sans parcourir tout le menu à chaque page.
 * Invisible tant qu'il n'a pas le focus (touche Tab).
 */
const SkipLink = () => {
  const goToContent = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target =
      document.getElementById("contenu") ??
      document.querySelector<HTMLElement>("main") ??
      document.querySelector<HTMLElement>("h1");
    if (!target) return;
    target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <a
      href="#contenu"
      onClick={goToContent}
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-foreground focus:shadow-lg focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-gold-dark"
    >
      Aller au contenu principal
    </a>
  );
};

export default SkipLink;
