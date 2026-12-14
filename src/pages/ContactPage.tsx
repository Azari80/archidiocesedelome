import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

const ContactPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="Contact — Archidiocèse de Lomé"
        description="Contactez l'Archevêché de Lomé : adresse, téléphone et courriel pour vos demandes pastorales, administratives ou d'information."
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact — Archidiocèse de Lomé",
          url: "https://archidiocesedelome.tg/contact",
          mainEntity: {
            "@type": "Organization",
            name: "Archidiocèse de Lomé",
            telephone: "+228 22 21 22 72",
            email: "archlom@yahoo.fr",
            address: {
              "@type": "PostalAddress",
              streetAddress: "561 rue Aniko Palako, 1 BP 348",
              addressLocality: "Lomé",
              addressCountry: "TG",
            },
          },
        }}
      />
      <Navbar />


      <section className="relative pt-32 md:pt-36 pb-12 md:pb-16 px-4 bg-navy-dark text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-16 h-0.5 gold-gradient mx-auto mb-6" />
          <h1 className="text-3xl md:text-5xl font-serif font-bold mb-4">Nous contacter</h1>
          <p className="text-primary-foreground/75 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
            L'Archevêché de Lomé est à votre écoute pour toute demande pastorale, administrative ou d'information.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 bg-ivory">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { icon: MapPin, title: "Adresse", value: "561 rue Aniko Palako, 1 BP 348, Lomé — Togo" },
            { icon: Phone, title: "Téléphone", value: "+228 22 21 22 72" },
            { icon: Mail, title: "Courriel", value: "archlom@yahoo.fr" },
            { icon: Clock, title: "Horaires", value: "Du lundi au vendredi, de 8 h à 12 h et de 15 h à 17 h" },
          ].map(({ icon: Icon, title, value }) => (
            <div key={title} className="p-4 sm:p-6 md:p-7 rounded-2xl bg-card border border-border card-hover flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center">
                <Icon className="w-5 h-5 text-gold-dark" />
              </div>
              <div className="min-w-0 [overflow-wrap:anywhere]">
                <h2 className="font-serif font-semibold text-foreground mb-1">{title}</h2>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {title === "Téléphone" ? <a className="underline" href={`tel:${value.split(" ").join("")}`}>{value}</a> :
                    title === "Courriel" ? <a className="underline" href={`mailto:${value}`}>{value}</a> : value}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="max-w-3xl mx-auto mt-12 text-center">
          <a
            href="mailto:archlom@yahoo.fr"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg gold-gradient text-navy-dark font-semibold text-sm hover:opacity-90 transition-opacity"
          >
            <Mail className="w-4 h-4" />
            Écrire à l'Archevêché
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactPage;
