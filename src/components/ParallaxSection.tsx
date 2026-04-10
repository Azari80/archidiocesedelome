import parallaxBg from "@/assets/parallax-spiritual.jpg";

const ParallaxSection = () => {
  return (
    <section
      className="relative h-64 md:h-80 bg-fixed bg-center bg-cover flex items-center justify-center"
      style={{ backgroundImage: `url(${parallaxBg})` }}
    >
      <div className="absolute inset-0 bg-navy-dark/60" />
      <div className="relative z-10 text-center px-4">
        <p className="font-serif text-xl md:text-3xl text-primary-foreground italic leading-relaxed max-w-2xl">
          « Je suis avec vous tous les jours, jusqu'à la fin du monde. »
        </p>
        <p className="text-gold-light text-sm mt-4 tracking-wider">— Matthieu 28, 20</p>
      </div>
    </section>
  );
};

export default ParallaxSection;
