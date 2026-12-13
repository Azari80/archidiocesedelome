import Seo from "@/components/Seo";
import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FileText, Download, BookOpen, Music, Heart, GraduationCap, Users, Church } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

type Resource = { title: string; description: string; href: string; format?: string };
type Category = { icon: typeof FileText; title: string; desc: string; resources: Resource[] };

const ICONS: Record<string, typeof FileText> = {
  FileText, BookOpen, Music, Heart, GraduationCap, Users, Church,
};

const CATEGORY_META: { title: string; desc: string; icon: typeof FileText }[] = [
  { title: "Documents officiels", icon: FileText, desc: "Décrets, lettres pastorales et communications de l'Archevêque." },
  { title: "Catéchèse", icon: BookOpen, desc: "Manuels, parcours et fiches pour les catéchistes et les familles." },
  { title: "Liturgie & musique sacrée", icon: Music, desc: "Chants, partitions et ordo pour les célébrations." },
  { title: "Sacrements", icon: Heart, desc: "Documents nécessaires pour la préparation aux sacrements." },
  { title: "Formation", icon: GraduationCap, desc: "Documents de formation pour agents pastoraux et laïcs engagés." },
  { title: "Pastorale des jeunes & familles", icon: Users, desc: "Outils d'animation et de pastorale." },
  { title: "Vie paroissiale", icon: Church, desc: "Modèles, formulaires et chartes utiles aux paroisses." },
];

const RessourcesPage = () => {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    (async () => {
      const { data } = await (supabase as any)
        .from("resources")
        .select("*")
        .eq("status", "published")
        .order("created_at", { ascending: false });
      const rows = (data ?? []) as any[];
      const grouped = CATEGORY_META.map((meta) => {
        const items = rows
          .filter((r) => r.category === meta.title)
          .map<Resource>((r) => ({
            title: r.title,
            description: r.description ?? "",
            href: r.file_url,
            format: r.format ?? "PDF",
          }));
        const icon = (rows.find((r) => r.category === meta.title)?.icon && ICONS[rows.find((r) => r.category === meta.title)!.icon]) || meta.icon;
        return { icon, title: meta.title, desc: meta.desc, resources: items };
      }).filter((c) => c.resources.length > 0);
      setCategories(grouped);
    })();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Seo title="Ressources diocésaines — Archidiocèse de Lomé" description="Consultez les ressources et documents proposés par l’Archidiocèse de Lomé." />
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
          {categories.length === 0 ? (
            <p className="text-center text-muted-foreground italic py-10">
              Les ressources seront publiées prochainement.
            </p>
          ) : (
            categories.map(({ icon: Icon, title, desc, resources }) => (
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
                        {r.description && <p className="text-sm text-muted-foreground mt-0.5">{r.description}</p>}
                      </div>
                      <a
                        href={r.href}
                        target={r.href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        download
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg gold-gradient text-navy-dark font-semibold text-sm hover:opacity-90 transition-opacity shrink-0"
                      >
                        <Download className="w-4 h-4" />
                        {r.format ?? "Télécharger"}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))
          )}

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
