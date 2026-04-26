import { Church, Heart, Users, CalendarDays, PlayCircle, Mail } from "lucide-react";
import { Link } from "react-router-dom";

const items = [
  { icon: Church, label: "Paroisses", desc: "Trouvez votre paroisse", to: "/paroisses" },
  { icon: Heart, label: "Sacrements", desc: "Baptême, mariage, etc.", to: "/archidiocese/organisation" },
  { icon: Users, label: "Vocations", desc: "L'appel de Dieu", to: "/archidiocese/organisation" },
  { icon: CalendarDays, label: "Agenda", desc: "Événements à venir", to: "/#agenda" },
  { icon: PlayCircle, label: "Médias", desc: "Vidéos et photos", to: "/#medias" },
  { icon: Mail, label: "Contact", desc: "Nous écrire", to: "/contact" },
];

const QuickAccessSection = () => {
  return (
    <section className="py-16 md:py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-4xl font-serif font-bold text-foreground mb-3">
            Accès rapides
          </h2>
          <p className="text-muted-foreground">Explorez les services de l'Archidiocèse</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {items.map(({ icon: Icon, label, desc, to }) => (
            <Link
              key={label}
              to={to}
              className="group flex flex-col items-center p-6 md:p-8 rounded-xl bg-card border border-border card-hover text-center"
            >
              <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mb-4 group-hover:bg-gold/20 transition-colors">
                <Icon className="w-6 h-6 text-gold-dark" />
              </div>
              <h3 className="font-serif font-semibold text-foreground mb-1">{label}</h3>
              <p className="text-xs text-muted-foreground">{desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuickAccessSection;
