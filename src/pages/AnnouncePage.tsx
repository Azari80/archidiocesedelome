import { Link } from "react-router-dom";
import { ArrowLeft, Calendar, Cross } from "lucide-react";
import archbishopImg from "@/assets/archbishop-portrait.jpg";
import galleryCathedral from "@/assets/gallery-cathedral.jpg";
import galleryMass from "@/assets/gallery-mass.jpg";
import galleryOrdination from "@/assets/gallery-ordination.jpg";
import galleryChoir from "@/assets/gallery-choir.jpg";
import parallaxBg from "@/assets/parallax-spiritual.jpg";

const biographyItems = [
  { year: "1958", text: "Né le 7 octobre 1958" },
  { year: "1985", text: "Ordonné prêtre le 9 août 1985" },
  { year: "2007", text: "Évêque d'Aného depuis 2007" },
  { year: "2025", text: "Administrateur apostolique de Lomé" },
  { year: "2026", text: "Archevêque de Lomé" },
];

const galleryImages = [
  { src: galleryCathedral, alt: "Cathédrale de Lomé", caption: "Cathédrale du Sacré-Cœur de Lomé" },
  { src: galleryMass, alt: "Célébration eucharistique", caption: "Célébration eucharistique solennelle" },
  { src: galleryOrdination, alt: "Ordination épiscopale", caption: "Ordination épiscopale" },
  { src: galleryChoir, alt: "Chorale paroissiale", caption: "Chorale de l'Archidiocèse" },
];

const AnnouncePage = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-end overflow-hidden">
        <img
          src={archbishopImg}
          alt="Mgr Isaac Jogues Kodjo Agbéménya Gaglo"
          className="absolute inset-0 w-full h-full object-cover object-top"
          width={1920}
          height={900}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/60 to-transparent" />
        <div className="absolute top-0 left-0 right-0 h-1 gold-gradient opacity-80" />

        <div className="relative z-10 w-full px-4 pb-12 md:pb-16 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 mb-4 px-3 py-1.5 rounded-full border border-gold-light/30 bg-gold/10 backdrop-blur-sm">
            <Cross className="w-3.5 h-3.5 text-gold-light" />
            <span className="text-gold-light text-xs font-medium tracking-wider uppercase">
              Annonce officielle
            </span>
          </div>

          <h1 className="text-2xl md:text-4xl lg:text-5xl font-serif font-bold text-primary-foreground leading-tight mb-4 animate-fade-up">
            Nomination de{" "}
            <span className="gold-text">Mgr Isaac Jogues Kodjo Agbéménya Gaglo</span>{" "}
            comme Archevêque de Lomé
          </h1>

          <div className="flex items-center gap-2 text-primary-foreground/60 text-sm">
            <Calendar className="w-4 h-4" />
            <span>10 avril 2026</span>
          </div>
        </div>
      </section>

      {/* Official Text */}
      <section className="py-16 md:py-24 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="relative rounded-2xl border border-gold-light/30 bg-card p-8 md:p-12 shadow-lg">
            <div className="absolute top-0 left-0 right-0 h-1 gold-gradient" />

            <span className="inline-block mb-6 px-3 py-1 rounded-full gold-gradient text-navy-dark text-xs font-bold uppercase tracking-wider">
              Communiqué
            </span>

            <div className="space-y-6 text-foreground/85 leading-relaxed text-base md:text-lg font-light">
              <p>
                Le 10 avril 2026, le Saint-Siège a annoncé la nomination de Son Excellence{" "}
                <strong className="text-foreground font-semibold">
                  Mgr Isaac Jogues Kodjo Agbéménya Gaglo
                </strong>{" "}
                comme Archevêque de Lomé.
              </p>
              <p>
                Jusqu'à cette nomination, il était Évêque du diocèse d'Aného et Administrateur
                apostolique de l'Archidiocèse de Lomé.
              </p>
              <p>
                Cette nomination marque une étape importante dans la vie de l'Église au Togo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Biography */}
      <section className="py-16 md:py-24 px-4 bg-ivory">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <div className="w-16 h-0.5 gold-gradient mx-auto mb-6" />
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground">
              Biographie
            </h2>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gold-light/40 -translate-x-1/2" />

            <div className="space-y-8">
              {biographyItems.map((item, index) => (
                <div
                  key={index}
                  className={`relative flex items-start gap-6 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full gold-gradient border-2 border-card shadow-md z-10" />

                  <div className={`ml-14 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                    <div className="inline-block px-3 py-1 rounded-full bg-gold/10 text-gold-dark text-xs font-bold mb-2">
                      {item.year}
                    </div>
                    <p className="text-foreground font-medium">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Spiritual Quote */}
      <section
        className="relative h-64 md:h-80 bg-fixed bg-center bg-cover flex items-center justify-center"
        style={{ backgroundImage: `url(${parallaxBg})` }}
      >
        <div className="absolute inset-0 bg-navy-dark/70" />
        <div className="relative z-10 text-center px-4 max-w-3xl">
          <div className="w-8 h-0.5 gold-gradient mx-auto mb-6" />
          <p className="font-serif text-xl md:text-2xl lg:text-3xl text-primary-foreground italic leading-relaxed">
            « Que l'Esprit Saint guide notre Église dans cette nouvelle étape de son histoire. »
          </p>
          <div className="w-8 h-0.5 gold-gradient mx-auto mt-6" />
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 md:py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-3">
              Galerie
            </h2>
            <p className="text-muted-foreground">Moments de foi et de communion</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryImages.map((img, index) => (
              <div
                key={index}
                className={`group relative overflow-hidden rounded-xl ${
                  index === 0 ? "col-span-2 row-span-2" : ""
                }`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  width={800}
                  height={600}
                  className="w-full h-full object-cover aspect-square group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <span className="text-primary-foreground text-sm font-medium">{img.caption}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Back Button */}
      <section className="py-12 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-navy text-primary-foreground font-medium text-sm hover:bg-navy-dark transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour à l'accueil
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy-dark text-primary-foreground py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-primary-foreground/40 text-xs">
            © 2026 Archidiocèse de Lomé — Conçu avec soin par{" "}
            <span className="gold-text font-semibold">WEBGENY</span>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default AnnouncePage;
