import SectionPage from "@/components/SectionPage";
import { servicesData } from "@/data/diocese";
import { Radio, BookOpen, Users, Tv } from "lucide-react";
import { HeroBanner, SectionTitle, PeopleGrid } from "@/components/services/ServiceBlocks";
import img from "@/assets/services/communications.webp";

const ICONS = [Tv, BookOpen, Users, Radio];

const CommunicationsPage = () => {
  const s = servicesData.communications;
  return (
    <SectionPage
      title={s.title}
      subtitle="TV Spes · BU.NA.B. · Centre Christ Rédempteur"
      intro={s.description}
      breadcrumbs={[
        { label: "Archidiocèse", href: "/archidiocese/histoire" },
        { label: "Services diocésains", href: "/archidiocese/services" },
        { label: "Communications" },
      ]}
    >
      <HeroBanner image={img} alt="Studio de communication catholique" />

      <section className="mb-12">
        <SectionTitle kicker="Organes">Pôles de communication</SectionTitle>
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
        <SectionTitle kicker="Responsables">Équipe</SectionTitle>
        <PeopleGrid people={s.members} cols={3} />
      </section>
    </SectionPage>
  );
};

export default CommunicationsPage;
