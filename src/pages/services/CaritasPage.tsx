import SectionPage from "@/components/services/ServicePage";
import { servicesData } from "@/data/diocese";
import { MapPin, Phone, Mail, User, HandHeart } from "lucide-react";

const CaritasPage = () => {
  const s = servicesData.caritas;
  return (
    <SectionPage
      title={s.title}
      subtitle="La charité organisée de l'Église"
      intro={s.description}
      breadcrumbs={[
        { label: "Archidiocèse", href: "/archidiocese/histoire" },
        { label: "Services diocésains", href: "/archidiocese/services" },
        { label: "Caritas" },
      ]}
    >
      <div className="grid md:grid-cols-2 gap-8">
        <section>
          <h2 className="font-serif text-xl font-bold text-foreground mb-5">Équipe</h2>
          <div className="space-y-3">
            {s.members.map((m, i) => (
              <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border card-hover">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center"><User className="w-5 h-5 text-gold-dark" /></div>
                <div>
                  <p className="font-serif font-semibold text-foreground text-sm">{m.name}</p>
                  <p className="text-xs text-gold-dark">{m.role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl bg-navy-dark text-primary-foreground p-7 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 gold-gradient" />
          <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center mb-4">
            <HandHeart className="w-6 h-6 text-navy-dark" />
          </div>
          <h2 className="font-serif text-xl font-bold mb-4">Coordonnées</h2>
          <ul className="space-y-3 text-sm text-primary-foreground/85">
            <li className="flex items-start gap-3"><MapPin className="w-4 h-4 text-gold-light flex-shrink-0 mt-0.5" /><span>{s.contact.adresse}</span></li>
            <li className="flex items-start gap-3"><Phone className="w-4 h-4 text-gold-light flex-shrink-0 mt-0.5" /><span>{s.contact.telephone}</span></li>
            <li className="flex items-start gap-3"><Mail className="w-4 h-4 text-gold-light flex-shrink-0 mt-0.5" /><span>{s.contact.email}</span></li>
          </ul>
        </section>
      </div>
    </SectionPage>
  );
};

export default CaritasPage;
