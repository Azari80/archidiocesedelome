import SectionPage from "@/components/SectionPage";
import { servicesData } from "@/data/diocese";
import { User } from "lucide-react";

const SantePage = () => {
  const s = servicesData.sante;
  return (
    <SectionPage
      title={s.title}
      subtitle="Auprès des malades"
      intro={s.description}
      breadcrumbs={[
        { label: "Archidiocèse", href: "/archidiocese/histoire" },
        { label: "Services diocésains", href: "/archidiocese/services" },
        { label: "Santé" },
      ]}
    >
      <section>
        <h2 className="font-serif text-2xl font-bold text-foreground mb-2">Équipe</h2>
        <div className="w-12 h-0.5 gold-gradient mb-6" />
        <div className="grid sm:grid-cols-2 gap-4">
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
    </SectionPage>
  );
};

export default SantePage;
