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
            telephone: "+228 22 21 22 02",
            email: "contact@archidiocesedelome.tg",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Archevêché de Lomé, BP 348",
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
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
          {[
            { icon: MapPin, title: "Adresse", value: "Archevêché de Lomé, BP 348, Lomé — Togo" },
            { icon: Phone, title: "Téléphone", value: "+228 22 21 22 02" },
            { icon: Mail, title: "Courriel", value: "contact@archidiocesedelome.tg" },
            { icon: Clock, title: "Horaires", value: "Lundi – Vendredi : 8h00 – 17h00" },
          ].map(({ icon: Icon, title, value }) => (
            <div key={title} className="p-6 md:p-7 rounded-2xl bg-card border border-border card-hover flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center">
                <Icon className="w-5 h-5 text-gold-dark" />
              </div>
              <div>
                <h3 className="font-serif font-semibold text-foreground mb-1">{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="max-w-3xl mx-auto mt-12 text-center">
          <a
            href="mailto:contact@archidiocesedelome.tg"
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
