import parallaxBg from "@/assets/parallax-spiritual.jpg";

type Props = {
  quote?: string;
  reference?: string;
  image?: string;
  height?: "sm" | "md" | "lg";
};

const ParallaxSection = ({
  quote = "Je suis avec vous tous les jours, jusqu'à la fin du monde.",
  reference = "— Matthieu 28, 20",
  image = parallaxBg,
  height = "md",
}: Props) => {
  const heightClass =
    height === "sm" ? "h-48 md:h-64" : height === "lg" ? "h-80 md:h-[28rem]" : "h-64 md:h-80";

  return (
    <section
      className={`relative ${heightClass} bg-fixed bg-center bg-cover flex items-center justify-center`}
      style={{ backgroundImage: `url(${image})` }}
    >
      <div className="absolute inset-0 bg-navy-dark/65" />
      {/* Subtle gold lines for elegance */}
      <div className="absolute top-0 left-0 right-0 h-px gold-gradient opacity-60" />
      <div className="absolute bottom-0 left-0 right-0 h-px gold-gradient opacity-60" />
      <div className="relative z-10 text-center px-4 max-w-3xl">
        <p className="font-serif text-xl md:text-3xl text-primary-foreground italic leading-relaxed">
          « {quote} »
        </p>
        <p className="text-gold-light text-sm mt-4 tracking-wider">{reference}</p>
      </div>
    </section>
  );
};

export default ParallaxSection;
