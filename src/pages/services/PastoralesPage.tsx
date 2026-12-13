import SectionPage from "@/components/services/ServicePage";
import { servicesData } from "@/data/diocese";
import { Heart, Users, Sparkles, User } from "lucide-react";

const ICONS = [Heart, Users, Sparkles];

const PastoralesPage = () => {
  const s = servicesData.pastorales;
  return (
    <SectionPage
      title={s.title}
      subtitle="Famille · Jeunes · Vocations"
      intro={s.description}
      breadcrumbs={[
        { label: "Archidiocèse", href: "/archidiocese/histoire" },
        { label: "Services diocésains", href: "/archidiocese/services" },
        { label: "Pastorales" },
      ]}
    >
      <div className="space-y-12">
        {s.sections.map((sec, i) => {
          const Icon = ICONS[i] ?? Heart;
          return (
            <section key={sec.title} className="rounded-2xl bg-card border border-border p-6 md:p-8 card-hover">
              <div className="flex items-start gap-5 mb-5">
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-6 h-6 text-gold-dark" />
                </div>
                <div>
                  <h2 className="font-serif text-xl md:text-2xl font-bold text-foreground">{sec.title}</h2>
                  <p className="text-muted-foreground text-sm mt-2 leading-relaxed">{sec.desc}</p>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-3 pl-0 md:pl-[68px]">
                {sec.members.map((m, j) => (
                  <div key={j} className="flex items-center gap-3 p-3 rounded-lg bg-ivory border border-border">
                    <User className="w-4 h-4 text-gold-dark" />
                    <div>
                      <p className="text-sm font-serif font-semibold text-foreground">{m.name}</p>
                      <p className="text-xs text-muted-foreground">{m.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </SectionPage>
  );
};

export default PastoralesPage;
