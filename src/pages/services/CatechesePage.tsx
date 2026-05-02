import SectionPage from "@/components/SectionPage";
import { servicesData } from "@/data/diocese";
import { BookOpen, User, MapPin } from "lucide-react";

const CatechesePage = () => {
  const s = servicesData.catechese;
  return (
    <SectionPage
      title={s.title}
      subtitle="Annoncer la foi"
      intro={s.description}
      breadcrumbs={[
        { label: "Archidiocèse", href: "/archidiocese/histoire" },
        { label: "Services diocésains", href: "/archidiocese/services" },
        { label: "Catéchèse" },
      ]}
    >
      <section className="mb-10">
        <h2 className="font-serif text-2xl font-bold text-foreground mb-2">Direction</h2>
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

      <section className="rounded-2xl bg-navy-dark text-primary-foreground p-7 md:p-9 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 gold-gradient" />
        <div className="flex items-start gap-5">
          <div className="w-14 h-14 rounded-full gold-gradient flex items-center justify-center flex-shrink-0">
            <BookOpen className="w-7 h-7 text-navy-dark" />
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-gold-light mb-2">Centre catéchétique</p>
            <h2 className="font-serif text-xl md:text-2xl font-bold mb-2">{s.centre.title}</h2>
            <p className="text-primary-foreground/75 mb-4">{s.centre.description}</p>
            <p className="inline-flex items-center gap-2 text-sm text-gold-light"><MapPin className="w-4 h-4" /> {s.centre.contact}</p>
          </div>
        </div>
      </section>
    </SectionPage>
  );
};

export default CatechesePage;
