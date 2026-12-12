import SectionPage from "@/components/SectionPage";
import { servicesData } from "@/data/diocese";
import { MapPin, Phone, Mail, Clock, Globe } from "lucide-react";
import { HeroBanner, SectionTitle, PeopleGrid } from "@/components/services/ServiceBlocks";
import img from "@/assets/services/administratif.webp";

const ServicesAdministratifsPage = () => {
  const s = servicesData.administratifs as typeof servicesData.administratifs & {
    contact: { adresse: string; telephone: string; email: string; horaires: string; site?: string };
    secretariatArcheveche: { name: string; role: string }[];
    secretariatParticulier: { name: string; role: string }[];
  };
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
      <HeroBanner image={img} alt="Bureau de la Chancellerie" />

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <section className="rounded-2xl bg-card border border-border p-7 shadow-sm">
          <SectionTitle kicker="Coordonnées">Nous contacter</SectionTitle>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3"><MapPin className="w-5 h-5 text-gold-dark flex-shrink-0 mt-0.5" /><span>{s.contact.adresse}</span></li>
            <li className="flex items-start gap-3"><Phone className="w-5 h-5 text-gold-dark flex-shrink-0 mt-0.5" /><span>{s.contact.telephone}</span></li>
            <li className="flex items-start gap-3"><Mail className="w-5 h-5 text-gold-dark flex-shrink-0 mt-0.5" /><a href={`mailto:${s.contact.email}`} className="hover:text-gold-dark">{s.contact.email}</a></li>
            {s.contact.site && <li className="flex items-start gap-3"><Globe className="w-5 h-5 text-gold-dark flex-shrink-0 mt-0.5" /><span>{s.contact.site}</span></li>}
            <li className="flex items-start gap-3"><Clock className="w-5 h-5 text-gold-dark flex-shrink-0 mt-0.5" /><span>{s.contact.horaires}</span></li>
          </ul>
        </section>

        <section className="rounded-2xl bg-navy-dark text-primary-foreground p-7 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 gold-gradient" />
          <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-gold-light mb-3">Mission</p>
          <h2 className="font-serif text-2xl font-bold mb-4">Au service de l'Archevêque</h2>
          <p className="text-primary-foreground/80 text-sm leading-relaxed">
            Le Secrétariat de l'Archevêché coordonne l'accueil, le courrier officiel, les audiences
            et la liaison entre l'Archevêque, la Curie diocésaine et les paroisses.
          </p>
        </section>
      </div>

      <section className="mb-10">
        <SectionTitle kicker="Équipe">Secrétariat de l'Archevêché</SectionTitle>
        <PeopleGrid people={s.secretariatArcheveche} />
      </section>

      <section>
        <SectionTitle kicker="Équipe">Secrétariat particulier</SectionTitle>
        <PeopleGrid people={s.secretariatParticulier} />
      </section>
    </SectionPage>
  );
};

export default ServicesAdministratifsPage;
