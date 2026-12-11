import { Link } from "react-router-dom";
import { ArrowLeft, Cross, Mail, Newspaper } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import { usePhotosPublished } from "@/hooks/usePhotosPublished";
import archbishopImg from "@/assets/gaglo-officiel-portrait.webp";
import armoiries from "@/assets/armoiries-mgr-gaglo.webp";
import galleryCathedral from "@/assets/gallery-cathedral.webp";
import galleryInterior from "@/assets/gallery-interior.webp";
import galleryCathedralPalm from "@/assets/gallery-cathedral-palm.webp";
import parallaxBg from "@/assets/parallax-spiritual.webp";
import { emerites } from "@/data/emerites";

const timelineItems = [
  { year: "1958", text: "Naissance le 7 octobre 1958" },
  { year: "1985", text: "Ordination sacerdotale le 9 août 1985" },
  { year: "2007", text: "Nommé Évêque du diocèse d'Aného" },
  { year: "2024", text: "Administrateur apostolique de l'Archidiocèse de Lomé" },
  { year: "2026", text: "Archevêque métropolitain de Lomé" },
];

const cathedralGallery = [
  { src: galleryCathedral, alt: "Cathédrale du Sacré-Cœur de Lomé", caption: "Cathédrale du Sacré-Cœur" },
  { src: galleryInterior, alt: "Intérieur de la Cathédrale", caption: "Nef de la Cathédrale" },
  { src: galleryCathedralPalm, alt: "Clochers de la Cathédrale", caption: "Les clochers de Lomé" },
];

const archbishopList = emerites.filter((e) => e.basePath === "archeveques-emerites");
const adminList = emerites.filter((e) => e.basePath === "administrateur-apostolique");

const ArchbishopPage = () => {
  const { published: photosPublished } = usePhotosPublished();
  const galleryImages = [
    {
      src: photosPublished ? archbishopImg : armoiries,
      alt: photosPublished
        ? "Portrait officiel de Mgr Gaglo"
        : "Armoiries épiscopales de Mgr Isaac Jogues Gaglo — In finem dilexit eos",
      caption: photosPublished ? "Portrait officiel" : "Armoiries épiscopales",
      contain: !photosPublished,
    },
    ...cathedralGallery.map((g) => ({ ...g, contain: false })),
  ];

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="Mgr Isaac Jogues Gaglo — Archevêque de Lomé"
        description="Biographie et mission de Son Excellence Mgr Isaac Jogues Kodjo Agbéménya Gaglo, Archevêque métropolitain de Lomé."
      />
      <Navbar />

      {/* Hero */}
      <section className="relative bg-ivory pt-28 md:pt-32 lg:pt-36">
        <div className="absolute top-0 left-0 right-0 h-1 gold-gradient opacity-80" />
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24">
          <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">
            <div className="relative w-64 md:w-80 flex-shrink-0">
              <div className="absolute -inset-3 rounded-2xl gold-gradient opacity-20 blur-sm" />
              {photosPublished ? (
                <img
                  src={archbishopImg}
                  alt="Son Excellence Mgr Isaac Jogues Kodjo Agbéménya Gaglo"
                  style={{ objectPosition: "center top" }}
                  className="relative w-full rounded-2xl shadow-xl object-cover aspect-[3/4]"
                  loading="eager"
                  decoding="async"
                />
              ) : (
                <div className="relative w-full rounded-2xl shadow-xl bg-ivory border border-gold-light/30 aspect-[3/4] flex items-center justify-center p-5">
                  <img
                    src={armoiries}
                    alt="Armoiries épiscopales de Mgr Isaac Jogues Kodjo Agbéménya Gaglo — In finem dilexit eos"
                    className="w-full h-full object-contain"
                    loading="eager"
                    decoding="async"
                  />
                </div>
              )}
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

      {/* Archevêques émérites */}
      <section className="py-16 md:py-24 px-4 bg-ivory">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="w-16 h-0.5 gold-gradient mx-auto mb-6" />
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-3">
              Archevêques émérites
            </h2>
            <p className="text-muted-foreground text-sm">
              Ceux qui ont guidé l'Église à Lomé avant Mgr Gaglo
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {archbishopList.map((b) => (
              <Link
                key={b.slug}
                to={`/${b.basePath}/${b.slug}`}
                className="group p-6 rounded-xl bg-card border border-border card-hover text-center transition-all hover:border-gold-light/60 hover:shadow-[0_8px_30px_-12px_hsl(var(--gold)/0.35)]"
              >
                <div className="w-32 h-32 mx-auto mb-5 rounded-full overflow-hidden border-2 border-gold-light/30 shadow-lg bg-ivory flex items-center justify-center">
                  <img
                    src={b.img}
                    alt={b.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    loading="lazy" decoding="async"
                  />
                </div>
                <h3 className="font-serif font-bold text-foreground text-base mb-1 group-hover:text-gold-dark transition-colors">
                  {b.name}
                </h3>
                <div className="inline-block px-3 py-1 rounded-full bg-gold/10 text-gold-dark text-xs font-bold mb-3">
                  {b.years}
                </div>
                <p className="text-muted-foreground text-xs leading-relaxed">{b.shortDesc}</p>
                <span className="block mt-4 text-[11px] font-semibold uppercase tracking-wider text-gold-dark/80 group-hover:text-gold-dark">
                  Voir la biographie →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Administrateur apostolique */}
      <section className="py-16 md:py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <div className="w-16 h-0.5 gold-gradient mx-auto mb-6" />
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-3">
              Administrateur apostolique
            </h2>
            <p className="text-muted-foreground text-sm">
              Période de transition de l'Archidiocèse de Lomé
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6">
            {adminList.map((b) => (
              <Link
                key={b.slug}
                to={`/${b.basePath}/${b.slug}`}
                className="group flex flex-col md:flex-row items-center gap-6 p-6 md:p-8 rounded-2xl bg-card border border-gold-light/30 shadow-[0_4px_24px_-12px_hsl(var(--gold)/0.2)] hover:shadow-[0_8px_32px_-12px_hsl(var(--gold)/0.4)] transition-all"
              >
                <div className="w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden border-2 border-gold-light/30 shadow-lg bg-ivory flex-shrink-0 flex items-center justify-center">
                  <img
                    src={b.img}
                    alt={b.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    loading="lazy" decoding="async"
                  />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-dark mb-2">
                    {b.rank}
                  </p>
                  <h3 className="font-serif font-bold text-foreground text-lg md:text-xl mb-2 group-hover:text-gold-dark transition-colors">
                    {b.name}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{b.shortDesc}</p>
                </div>
              </Link>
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
              <div key={index} className={`group relative overflow-hidden rounded-xl aspect-square ${img.contain ? "bg-ivory border border-gold-light/30 p-4" : ""}`}>
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy" decoding="async"
                  className={`w-full h-full group-hover:scale-105 transition-transform duration-500 ${img.contain ? "object-contain" : "object-cover"}`}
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

      <Footer />
    </div>
  );
};

export default ArchbishopPage;
