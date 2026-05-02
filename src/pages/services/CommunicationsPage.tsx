import SectionPage from "@/components/SectionPage";
import { servicesData } from "@/data/diocese";
import { Radio, BookOpen, Mic, Users, User } from "lucide-react";

const ICONS = [Radio, BookOpen, Mic, Users];

const CommunicationsPage = () => {
  const s = servicesData.communications;
  return (
    <SectionPage
      title={s.title}
      subtitle="EDIVERBUM · BI.DI.S.A · CEDICOM"
      intro={s.description}
      breadcrumbs={[
        { label: "Archidiocèse", href: "/archidiocese/histoire" },
        { label: "Services diocésains", href: "/archidiocese/services" },
        { label: "Communications" },
      ]}
    >
      <section className="mb-12">
        <h2 className="font-serif text-2xl font-bold text-foreground mb-2">Organes</h2>
        <div className="w-12 h-0.5 gold-gradient mb-6" />
        <div className="grid sm:grid-cols-2 gap-5">
          {s.organes.map((o, i) => {
            const Icon = ICONS[i] ?? Radio;
            return (
              <article key={o.title} className="rounded-2xl bg-card border border-border p-6 card-hover">
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-gold-dark" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-foreground mb-2">{o.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{o.desc}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="font-serif text-2xl font-bold text-foreground mb-2">Équipe</h2>
        <div className="w-12 h-0.5 gold-gradient mb-6" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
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

export default CommunicationsPage;
