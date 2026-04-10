const WelcomeSection = () => {
  return (
    <section className="py-16 md:py-24 px-4">
      <div className="max-w-3xl mx-auto text-center">
        <div className="w-16 h-0.5 gold-gradient mx-auto mb-8" />
        <h2 className="text-2xl md:text-4xl font-serif font-bold text-foreground mb-6">
          Bienvenue dans l'Archidiocèse de Lomé
        </h2>
        <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
          Terre de foi, de communion et de mission, l'Archidiocèse de Lomé œuvre chaque
          jour pour annoncer l'Évangile, accompagner les fidèles et servir la société
          dans l'espérance.
        </p>
        <div className="w-16 h-0.5 gold-gradient mx-auto mt-8" />
      </div>
    </section>
  );
};

export default WelcomeSection;
