import { Link } from "react-router-dom";
import { ArrowLeft, Cross, Mail, Newspaper } from "lucide-react";
import Navbar from "@/components/Navbar";
import archbishopImg from "@/assets/gaglo-officiel-portrait.png";
import coatOfArms from "@/assets/coat-of-arms.jpg";
import galleryCathedral from "@/assets/gallery-cathedral.jpg";
import galleryInterior from "@/assets/gallery-interior.jpg";
import galleryCathedralPalm from "@/assets/gallery-cathedral-palm.jpg";
import parallaxBg from "@/assets/parallax-spiritual.jpg";
import bishopBarrigah from "@/assets/bishop-barrigah.jpg";
import bishopDzakpah from "@/assets/bishop-dzakpah.png";
import bishopKpodzro from "@/assets/bishop-kpodzro.png";
import bishopDosseh from "@/assets/bishop-dosseh.png";
import bishopCessou from "@/assets/bishop-cessou.png";
import bishopStrebler from "@/assets/bishop-strebler.png";

const timelineItems = [
  { year: "1958", text: "Naissance le 7 octobre 1958" },
  { year: "1985", text: "Ordination sacerdotale le 9 août 1985" },
  { year: "2007", text: "Nommé Évêque du diocèse d'Aného" },
  { year: "2025", text: "Administrateur apostolique de l'Archidiocèse de Lomé" },
  { year: "2026", text: "Archevêque métropolitain de Lomé" },
];

const galleryImages = [
  { src: archbishopImg, alt: "Portrait officiel de Mgr Gaglo", caption: "Portrait officiel" },
  { src: galleryCathedral, alt: "Cathédrale du Sacré-Cœur de Lomé", caption: "Cathédrale du Sacré-Cœur" },
  { src: galleryInterior, alt: "Intérieur de la Cathédrale", caption: "Nef de la Cathédrale" },
  { src: galleryCathedralPalm, alt: "Clochers de la Cathédrale", caption: "Les clochers de Lomé" },
];

const bishops = [
  {
    name: "Mgr Nicodème Barrigah-Bénissan",
    years: "2019 – 2024",
    desc: "Administrateur apostolique, il a assuré la continuité pastorale de l'Archidiocèse durant une période de transition.",
    img: bishopBarrigah,
  },
  {
    name: "Mgr Denis Amuzu-Dzakpah",
    years: "2007 – 2019",
    desc: "Archevêque engagé dans la modernisation pastorale et le dialogue interreligieux au Togo.",
    img: bishopDzakpah,
  },
  {
    name: "Mgr Philippe Fanoko Kpodzro",
    years: "1992 – 2007",
    desc: "Figure majeure de l'Église togolaise, médiateur de la Conférence nationale souveraine et promoteur de la paix.",
    img: bishopKpodzro,
  },
  {
    name: "Mgr Robert Casimir Dosseh-Anyron",
    years: "1962 – 1992",
    desc: "Premier Archevêque togolais de Lomé, il a incarné l'africanisation de l'Église locale et participé au Concile Vatican II.",
    img: bishopDosseh,
  },
  {
    name: "Mgr Jean-Marie Cessou",
    years: "1955 – 1962",
    desc: "Premier Archevêque de Lomé lors de l'érection du diocèse en archidiocèse métropolitain.",
    img: bishopCessou,
  },
  {
    name: "Mgr Joseph Strebler",
    years: "1945 – 1955",
    desc: "Vicaire apostolique qui a préparé la transition vers l'archidiocèse et développé les structures ecclésiales.",
    img: bishopStrebler,
  },
];

const ArchbishopPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      {/* Hero */}
      <section className="relative bg-ivory pt-20 md:pt-24 lg:pt-28">
        <div className="absolute top-0 left-0 right-0 h-1 gold-gradient opacity-80" />
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24">
          <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">
            <div className="relative w-64 md:w-80 flex-shrink-0">
              <div className="absolute -inset-3 rounded-2xl gold-gradient opacity-20 blur-sm" />
              <img
                src={archbishopImg}
                alt="Son Excellence Mgr Isaac Jogues Kodjo Agbéménya Gaglo"
                style={{ objectPosition: "center top" }}
                className="relative w-full rounded-2xl shadow-xl object-cover aspect-[3/4]"
                loading="eager"
                decoding="async"
              />
            </div>
            <div className="text-center md:text-left flex-1">
              <div className="inline-flex items-center gap-2 mb-4 px-3 py-1.5 rounded-full border border-gold-light/30 bg-gold/10">
                <Cross className="w-3.5 h-3.5 text-gold-dark" />
                <span className="text-gold-dark text-xs font-semibold tracking-wider uppercase">
                  Archevêque de Lomé
                </span>
              </div>
              <h1 className="text-2xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground leading-tight mb-4">
                Son Excellence{" "}
                <span className="gold-text">Mgr Isaac Jogues Kodjo Agbéménya Gaglo</span>
              </h1>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-6">
                Archevêque métropolitain de Lomé depuis le 10 avril 2026, nommé par le Saint-Siège.
              </p>
              <img src={coatOfArms} alt="Armoiries" className="w-20 h-auto mx-auto md:mx-0 opacity-80" />
            </div>
          </div>
        </div>
      </section>

      {/* Parcours - rapproché */}
      <section className="py-8 md:py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <div className="w-16 h-0.5 gold-gradient mx-auto mb-4" />
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground">
              Parcours pastoral
            </h2>
          </div>
          <div className="space-y-6 text-foreground/85 leading-relaxed text-base md:text-lg font-light">
            <p>
              Mgr Isaac Jogues Kodjo Agbéménya Gaglo a consacré sa vie au service de l'Église et
              du peuple de Dieu. Ordonné prêtre en 1985, il a exercé son ministère dans plusieurs
              paroisses et institutions du diocèse, marquant chaque étape par un engagement pastoral
              profond et une proximité avec les fidèles.
            </p>
            <p>
              Nommé Évêque d'Aného en 2007, il a su conduire son diocèse avec sagesse, foi et
              détermination. Son sens de la communion ecclésiale et sa vision missionnaire ont été
              reconnus par sa nomination comme Administrateur apostolique de l'Archidiocèse de Lomé,
              puis comme Archevêque métropolitain.
            </p>
            <p>
              Homme de prière et d'action, il place l'évangélisation, la solidarité et la formation
              des fidèles au cœur de sa mission pastorale.
            </p>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 md:py-24 px-4 bg-ivory">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <div className="w-16 h-0.5 gold-gradient mx-auto mb-6" />
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground">Dates clés</h2>
          </div>
          <div className="relative">
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gold-light/40 -translate-x-1/2" />
            <div className="space-y-8">
              {timelineItems.map((item, index) => (
                <div
                  key={index}
                  className={`relative flex items-start gap-6 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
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
            « Que notre Église soit un signe vivant d'espérance, de communion et de foi. »
          </p>
          <p className="text-primary-foreground/50 text-sm mt-4">— Mgr Isaac Jogues Kodjo Agbéménya Gaglo</p>
          <div className="w-8 h-0.5 gold-gradient mx-auto mt-6" />
        </div>
      </section>

      {/* Évêques émérites - AVANT galerie */}
      <section className="py-16 md:py-24 px-4 bg-ivory">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="w-16 h-0.5 gold-gradient mx-auto mb-6" />
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-3">
              Archevêques émérites
            </h2>
            <p className="text-muted-foreground text-sm">Ceux qui ont guidé l'Église à Lomé avant Mgr Gaglo</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {bishops.map((bishop, i) => (
              <div key={i} className="p-6 rounded-xl bg-card border border-border card-hover text-center">
                <div className="w-32 h-32 mx-auto mb-5 rounded-full overflow-hidden border-2 border-gold-light/30 shadow-lg">
                  <img
                    src={bishop.img}
                    alt={bishop.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <h3 className="font-serif font-bold text-foreground text-base mb-1">{bishop.name}</h3>
                <div className="inline-block px-3 py-1 rounded-full bg-gold/10 text-gold-dark text-xs font-bold mb-3">
                  {bishop.years}
                </div>
                <p className="text-muted-foreground text-xs leading-relaxed">{bishop.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 md:py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="w-16 h-0.5 gold-gradient mx-auto mb-6" />
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-3">Galerie</h2>
            <p className="text-muted-foreground">Moments de mission et de communion</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryImages.map((img, index) => (
              <div key={index} className="group relative overflow-hidden rounded-xl aspect-square">
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <span className="text-primary-foreground text-sm font-medium">{img.caption}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 px-4">
        <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-navy text-primary-foreground font-medium text-sm hover:bg-navy-dark transition-colors"
          >
            <Newspaper className="w-4 h-4" />
            Voir les actualités
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg border border-gold-light/40 text-foreground font-medium text-sm hover:bg-gold/10 transition-colors"
          >
            <Mail className="w-4 h-4" />
            Contacter l'archidiocèse
          </Link>
        </div>
        <div className="max-w-3xl mx-auto text-center mt-6">
          <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground text-sm hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Retour à l'accueil
          </Link>
        </div>
      </section>

      <footer className="bg-navy-dark text-primary-foreground py-8 px-4">
        <div className="max-w-6xl mx-auto text-center space-y-2">
          <p className="text-primary-foreground/60 text-sm">Site officiel de l'Archidiocèse de Lomé</p>
          <p className="text-primary-foreground/40 text-xs">
            © 2026 Archidiocèse de Lomé — Conçu avec soin par{" "}
            <span className="gold-text font-semibold">WEBGENY</span>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default ArchbishopPage;
