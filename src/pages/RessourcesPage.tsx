import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FileText, Download, BookOpen, Music, Heart, GraduationCap, Users, Church } from "lucide-react";

type Resource = { title: string; description: string; href: string; format?: string };
type Category = { icon: typeof FileText; title: string; desc: string; resources: Resource[] };

const categories: Category[] = [
  {
    icon: FileText,
    title: "Documents officiels",
    desc: "Décrets, lettres pastorales et communications de l'Archevêque.",
    resources: [
      { title: "Décret de nominations 2025", description: "N° 340/25 — Nominations et affectations.", href: "/documents/decret-nominations-2025.pdf", format: "PDF" },
    ],
  },
  {
    icon: BookOpen,
    title: "Catéchèse",
    desc: "Manuels, parcours et fiches pour les catéchistes et les familles.",
    resources: [
      { title: "Programme diocésain de catéchèse", description: "Cadre et étapes de la catéchèse paroissiale.", href: "#", format: "PDF" },
      { title: "Fiches catéchumènes adultes", description: "Itinéraire de préparation aux sacrements.", href: "#", format: "PDF" },
    ],
  },
  {
    icon: Music,
    title: "Liturgie & musique sacrée",
    desc: "Chants, partitions et ordo pour les célébrations.",
    resources: [
      { title: "Recueil de chants liturgiques", description: "Sélection diocésaine pour la messe dominicale.", href: "#", format: "PDF" },
      { title: "Ordo liturgique", description: "Calendrier liturgique de l'année en cours.", href: "#", format: "PDF" },
    ],
  },
  {
    icon: Heart,
    title: "Sacrements",
    desc: "Documents nécessaires pour la préparation aux sacrements.",
    resources: [
      { title: "Dossier de mariage", description: "Pièces et étapes pour la préparation au mariage.", href: "#", format: "PDF" },
      { title: "Dossier de baptême", description: "Documents demandés par les paroisses.", href: "#", format: "PDF" },
    ],
  },
  {
    icon: GraduationCap,
    title: "Formation",
    desc: "Documents de formation pour agents pastoraux et laïcs engagés.",
    resources: [
      { title: "Guide du conseil paroissial", description: "Rôles, missions et fonctionnement.", href: "#", format: "PDF" },
    ],
  },
  {
    icon: Users,
    title: "Pastorale des jeunes & familles",
    desc: "Outils d'animation et de pastorale.",
    resources: [
      { title: "Carnet du jeune chrétien", description: "Prières et repères de vie chrétienne.", href: "#", format: "PDF" },
    ],
  },
  {
    icon: Church,
    title: "Vie paroissiale",
    desc: "Modèles, formulaires et chartes utiles aux paroisses.",
    resources: [
      { title: "Modèle de registre paroissial", description: "Modèles types pour l'administration paroissiale.", href: "#", format: "PDF" },
    ],
  },
];

const RessourcesPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="relative pt-32 md:pt-36 pb-12 md:pb-16 px-4 bg-navy-dark text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-16 h-0.5 gold-gradient mx-auto mb-6" />
          <h1 className="text-3xl md:text-5xl font-serif font-bold mb-4">Ressources</h1>
          <p className="text-primary-foreground/75 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
            Documents, guides et outils mis à disposition des paroisses, des fidèles et des agents pastoraux
            de l'Archidiocèse de Lomé.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20 px-4 bg-ivory">
        <div className="max-w-6xl mx-auto space-y-10">
          {categories.map(({ icon: Icon, title, desc, resources }) => (
            <div key={title} className="rounded-2xl bg-card border border-gold-light/30 overflow-hidden">
              <div className="p-6 md:p-7 border-b border-border flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-gold-dark" />
                </div>
                <div>
                  <h2 className="font-serif text-xl md:text-2xl font-bold text-navy-dark">{title}</h2>
                  <p className="text-muted-foreground text-sm mt-1">{desc}</p>
                </div>
              </div>
              <ul className="divide-y divide-border">
                {resources.map((r) => (
                  <li key={r.title} className="p-5 md:px-7 md:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-gold/5 transition-colors">
                    <div className="min-w-0">
                      <p className="font-semibold text-navy-dark">{r.title}</p>
                      <p className="text-sm text-muted-foreground mt-0.5">{r.description}</p>
                    </div>
                    <a
                      href={r.href}
                      target={r.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      download={r.href !== "#" && !r.href.startsWith("http")}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg gold-gradient text-navy-dark font-semibold text-sm hover:opacity-90 transition-opacity shrink-0"
                    >
                      <Download className="w-4 h-4" />
                      {r.format ?? "Télécharger"}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <p className="text-center text-sm text-muted-foreground italic">
            D'autres ressources seront ajoutées progressivement. Pour proposer un document, contactez l'Archevêché.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default RessourcesPage;
