import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ServiceCard as TServiceCard } from "@/data/servicesIndex";

export const ServiceCardItem = ({ service }: { service: TServiceCard }) => (
  <Link
    to={service.href}
    className="group relative block overflow-hidden rounded-2xl bg-card border border-border shadow-sm hover:shadow-xl transition-all duration-500 animate-fade-in"
  >
    <div className="relative aspect-[4/3] overflow-hidden">
      <img
        src={service.image}
        alt={service.title}
        loading="lazy" decoding="async"
        width={1280}
        height={832}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/85 via-navy-dark/30 to-transparent" />
      <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-ivory/90 backdrop-blur text-[10px] font-semibold tracking-[0.18em] uppercase text-gold-dark">
        {service.category}
      </span>
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <h3 className="font-serif text-lg md:text-xl font-bold text-primary-foreground leading-tight mb-1.5">
          {service.title}
        </h3>
        <div className="w-10 h-0.5 gold-gradient mb-2" />
      </div>
    </div>
    <div className="p-5">
      <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-3">
        {service.short}
      </p>
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] uppercase text-gold-dark group-hover:gap-3 transition-all">
        Voir plus <ArrowRight className="w-3.5 h-3.5" />
      </span>
    </div>
  </Link>
);

export default ServiceCardItem;
