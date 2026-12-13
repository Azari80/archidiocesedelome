import Seo from "@/components/Seo";
import { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackButton from "@/components/BackButton";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

type Crumb = { label: string; href?: string };

interface SectionPageProps {
  title: string;
  subtitle?: string;
  intro?: string;
  breadcrumbs?: Crumb[];
  children: ReactNode;
}

const SectionPage = ({ title, subtitle, intro, breadcrumbs, children }: SectionPageProps) => (
  <div className="min-h-screen bg-background">
    <Seo title={title + " — Archidiocèse de Lomé"}
      description={intro || [title, subtitle, "Archidiocèse de Lomé, Togo"].filter(Boolean).join(" · ")} />
    <Navbar />

    <section className="relative pt-32 md:pt-36 pb-12 md:pb-16 px-4 bg-navy-dark text-primary-foreground overflow-hidden">
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, white 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
      <div className="relative max-w-5xl mx-auto text-center">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Fil d’Ariane" className="mb-5 flex items-center justify-center flex-wrap gap-1 text-xs text-primary-foreground/60">
            {breadcrumbs.map((c, i) => (
              <span key={i} className="inline-flex items-center gap-1">
                {c.href ? (
                  <Link to={c.href} className="hover:text-gold-light transition-colors">
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-gold-light/80">{c.label}</span>
                )}
                {i < breadcrumbs.length - 1 && <ChevronRight className="w-3 h-3 opacity-50" />}
              </span>
            ))}
          </nav>
        )}
        <div className="w-16 h-0.5 gold-gradient mx-auto mb-6" />
        <h1 className="text-3xl md:text-5xl font-serif font-bold mb-3">{title}</h1>
        {subtitle && <p className="gold-text text-sm md:text-base font-semibold tracking-[0.18em] uppercase mb-4">{subtitle}</p>}
        {intro && (
          <p className="text-primary-foreground/75 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">{intro}</p>
        )}
      </div>
    </section>

    <main id="contenu" className="py-14 md:py-20 px-4 bg-ivory">
      <div className="max-w-5xl mx-auto prose-justify">
        <div className="mb-6"><BackButton /></div>
        {children}
      </div>
    </main>

    <Footer />
  </div>
);

export default SectionPage;
