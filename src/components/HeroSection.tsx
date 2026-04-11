import { Link } from "react-router-dom";
import heroBg from "@/assets/hero-cathedral.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-14 md:pt-16">
      <img
        src={heroBg}
        alt="Cathédrale de Lomé"
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={1080}
      />
      <div className="hero-overlay absolute inset-0" />
      
      {/* Gold shimmer line */}
      <div className="absolute top-0 left-0 right-0 h-1 gold-gradient opacity-80" />
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-gold-light/40 bg-gold/10 backdrop-blur-sm animate-fade-up">
          <span className="text-gold-light text-sm font-medium tracking-wider uppercase">
            Archidiocèse de Lomé
          </span>
        </div>
        
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold text-primary-foreground leading-tight mb-6 animate-fade-up-delay">
          Une nouvelle page s'ouvre{" "}
          <span className="gold-text">pour l'Église à Lomé</span>
        </h1>
        
        <p className="text-base md:text-lg text-primary-foreground/80 max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-up-delay-2">
          Le Saint-Siège a annoncé la nomination de Mgr Isaac Jogues Kodjo Agbéménya Gaglo
          comme Archevêque de Lomé
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up-delay-2">
          <Link to="/nomination-archeveque-lome-2026" className="px-8 py-3.5 rounded-lg gold-gradient text-navy-dark font-semibold text-sm tracking-wide hover:opacity-90 transition-opacity shadow-lg text-center">
            Lire l'annonce officielle
          </Link>
          <Link to="/nomination-archeveque-lome-2026" className="px-8 py-3.5 rounded-lg border border-gold-light/40 text-primary-foreground font-medium text-sm tracking-wide hover:bg-gold/10 transition-colors backdrop-blur-sm text-center">
            Découvrir l'Archevêque
          </Link>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
