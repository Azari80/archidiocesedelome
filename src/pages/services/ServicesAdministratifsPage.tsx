import SectionPage from "@/components/SectionPage";
import { servicesData } from "@/data/diocese";
import { MapPin, Phone, Mail, Clock, User } from "lucide-react";

const ServicesAdministratifsPage = () => {
  const s = servicesData.administratifs;
  return (
    <SectionPage
      title={s.title}
      subtitle="Secrétariat & accueil"
      intro={s.description}
      breadcrumbs={[
        { label: "Archidiocèse", href: "/archidiocese/histoire" },
        { label: "Services diocésains", href: "/archidiocese/services" },
        { label: "Administratifs" },
      ]}
    >
      <div className="grid md:grid-cols-2 gap-8">
        <section className="rounded-2xl bg-card border border-border p-7 shadow-sm">
          <h2 className="font-serif text-xl font-bold text-foreground mb-5">Coordonnées</h2>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3"><MapPin className="w-5 h-5 text-gold-dark flex-shrink-0 mt-0.5" /><span>{s.contact.adresse}</span></li>
            <li className="flex items-start gap-3"><Phone className="w-5 h-5 text-gold-dark flex-shrink-0 mt-0.5" /><span>{s.contact.telephone}</span></li>
            <li className="flex items-start gap-3"><Mail className="w-5 h-5 text-gold-dark flex-shrink-0 mt-0.5" /><span>{s.contact.email}</span></li>
            <li className="flex items-start gap-3"><Clock className="w-5 h-5 text-gold-dark flex-shrink-0 mt-0.5" /><span>{s.contact.horaires}</span></li>
          </ul>
        </section>

        <section>
          <h2 className="font-serif text-xl font-bold text-foreground mb-5">Équipe</h2>
          <div className="space-y-3">
            {s.members.map((m, i) => (
              <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border card-hover">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center"><User className="w-5 h-5 text-gold-dark" /></div>
                <div>
                  <p className="font-serif font-semibold text-foreground text-sm">{m.name}</p>
                  <p className="text-xs text-muted-foreground">{m.role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </SectionPage>
  );
};

export default ServicesAdministratifsPage;
