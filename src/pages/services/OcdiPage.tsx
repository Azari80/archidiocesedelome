import SectionPage from "@/components/SectionPage";
import { servicesData } from "@/data/diocese";
import { HeroBanner, SectionTitle, PeopleGrid } from "@/components/services/ServiceBlocks";
import { MapPin, Phone, Mail, HandHeart } from "lucide-react";
import img from "@/assets/services/ocdi.jpg";

const OcdiPage = () => {
  const s = servicesData.caritas;
  return (
    <SectionPage
      title="Conseil pour le Développement Humain Intégral & OCDI diocésaine"
      subtitle="La charité organisée de l'Église"
      intro="Le Conseil Diocésain pour le Développement Humain Intégral et l'OCDI (Organisation de la Charité pour un Développement Intégral) mettent en œuvre la diaconie de l'Église : action sociale, urgences, développement humain intégral et solidarité avec les plus pauvres."
      breadcrumbs={[
        { label: "Archidiocèse", href: "/archidiocese/histoire" },
        { label: "Services diocésains", href: "/archidiocese/services" },
        { label: "OCDI / DHI" },
      ]}
    >
      <HeroBanner image={img} alt="Action de l'OCDI auprès des familles" />

      <div className="grid md:grid-cols-2 gap-8 mb-10">
        <section>
          <SectionTitle kicker="Secrétariat">Responsables</SectionTitle>
          <PeopleGrid people={s.members} cols={1 as 2} />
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

export default OcdiPage;
