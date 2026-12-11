import { Heart, Users, BookOpen, Sun, Flame } from "lucide-react";
import parallaxBg from "@/assets/parallax-spiritual.webp";

const pillars = [
  { icon: Users, label: "Communauté vivante", text: "Une Église proche de son peuple, enracinée dans la fraternité." },
  { icon: Flame, label: "Évangélisation", text: "Porter la Bonne Nouvelle au cœur de la société togolaise." },
  { icon: BookOpen, label: "Mission", text: "Servir, éduquer, soigner et accompagner les plus fragiles." },
  { icon: Sun, label: "Jeunesse", text: "Former et inspirer la jeunesse, avenir de l'Église et du Togo." },
  { icon: Heart, label: "Espérance", text: "Être un signe d'espérance et de paix pour tous." },
];

const ChurchTodaySection = () => {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden" id="archidiocese">
      {/* Parallax background */}
      <div
        className="absolute inset-0 bg-fixed bg-center bg-cover"
        style={{ backgroundImage: `url(${parallaxBg})` }}
      />
      <div className="absolute inset-0 bg-navy-dark/80" />

      <div className="relative z-10 max-w-6xl mx-auto px-4">
        <div className="text-center mb-14">
          <div className="w-16 h-0.5 gold-gradient mx-auto mb-6" />
          <h2 className="text-2xl md:text-4xl font-serif font-bold text-primary-foreground mb-4">
            L'Église à Lomé <span className="gold-text">aujourd'hui</span>
          </h2>
          <p className="text-primary-foreground/60 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            L'Archidiocèse de Lomé est une communauté de foi, engagée dans la mission, la charité et l'espérance au service du peuple de Dieu.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6">
          {pillars.map((p, i) => (
            <div
              key={i}
              className="group text-center p-6 rounded-xl border border-gold-light/10 bg-navy/40 backdrop-blur-sm hover:bg-gold/10 hover:border-gold-light/30 transition-all duration-300"
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-full gold-gradient flex items-center justify-center">
                <p.icon className="w-6 h-6 text-navy-dark" />
              </div>
              <h3 className="font-serif font-semibold text-primary-foreground text-sm mb-2">{p.label}</h3>
              <p className="text-primary-foreground/50 text-xs leading-relaxed">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ChurchTodaySection;
