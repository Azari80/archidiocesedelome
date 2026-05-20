import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FileText, ExternalLink, Calendar, Download } from "lucide-react";

const decrees = [
  {
    year: "2024",
    ref: "N° 340/24",
    title: "Décret de nominations 2024",
    desc: "Nominations, affectations et communications officielles publiées par l'Archidiocèse de Lomé pour l'année 2024.",
    href: "/documents/decret-nominations-2024.pdf",
    download: true,
    available: true,
  },
];

const NominationsPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="relative pt-32 md:pt-36 pb-12 md:pb-16 px-4 bg-navy-dark text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-16 h-0.5 gold-gradient mx-auto mb-6" />
          <h1 className="text-3xl md:text-5xl font-serif font-bold mb-4">Nominations diocésaines</h1>
          <p className="text-primary-foreground/75 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
            Retrouvez ici les nominations, affectations et communications officielles publiées par l'Archidiocèse de Lomé.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 bg-ivory">
        <div className="max-w-4xl mx-auto">
          <div className="grid gap-5 md:gap-6">
            {decrees.map((d) => (
              <article
                key={d.ref}
                className="relative rounded-2xl border border-gold-light/30 bg-card p-6 md:p-8 shadow-sm card-hover overflow-hidden"
              >
                <div className="absolute top-0 left-0 right-0 h-1 gold-gradient" />
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="px-3 py-1 rounded-full gold-gradient text-navy-dark text-xs font-bold uppercase tracking-wider">
                    {d.year}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-muted-foreground text-xs">
                    <Calendar className="w-3.5 h-3.5" /> {d.ref}
                  </span>
                </div>
                <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mb-3">{d.title}</h2>
                <p className="text-muted-foreground leading-relaxed text-sm md:text-base mb-6">{d.desc}</p>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={d.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg gold-gradient text-navy-dark font-semibold text-sm hover:opacity-90 transition-opacity"
                  >
                    <FileText className="w-4 h-4" />
                    Consulter en ligne
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={d.href}
                    download
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border-2 border-gold-dark text-navy-dark font-semibold text-sm hover:bg-gold/10 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    Télécharger le PDF
                  </a>
                </div>
              </article>
            ))}

            {/* Placeholder pour les années à venir */}
            <div className="rounded-2xl border border-dashed border-border bg-card/50 p-6 md:p-8 text-center">
              <p className="text-muted-foreground text-sm italic">
                Les prochaines nominations et communications officielles seront publiées ici.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default NominationsPage;
