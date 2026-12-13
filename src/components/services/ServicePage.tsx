import { tones } from "./ServiceSymbol";
import { Link, useLocation } from "react-router-dom";
import type { ComponentProps } from "react";
import type SectionPage from "@/components/SectionPage";
import Navbar from "@/components/Navbar";
import Seo from "@/components/Seo";
import Footer from "@/components/Footer";
import BackButton from "@/components/BackButton";
import { servicesIndex } from "@/data/servicesIndex";
import { PastoralArt, Emblem } from "./PastoralArt";
import { ArrowRight } from "lucide-react";
import "./services.css";

export function ServiceHero({
  title,
  subtitle,
  intro,
  breadcrumbs,
}: Omit<ComponentProps<typeof SectionPage>, "children">) {
  const path = useLocation().pathname.replace(/\/$/, "");
  const service = servicesIndex.find((s) => s.href === path);
  const symbol =
    service?.id ?? (path.startsWith("/services/") ? path.slice(10) : "index");
  return (
    <header
      style={{ "--tone": tones[symbol] } as React.CSSProperties}
      className="service-hero"
      data-theme={service?.category}
    >
      <div className="service-wrap service-banner">
        <div>
          {breadcrumbs && (
            <nav aria-label="Fil d’Ariane">
              {breadcrumbs.map((c) =>
                c.href ? (
                  <Link key={c.label} to={c.href}>
                    {c.label} /{" "}
                  </Link>
                ) : (
                  <span key={c.label}>{c.label}</span>
                ),
              )}
            </nav>
          )}
          <div className="service-eyebrow">
            {service && <Emblem name={service.id} />}
            {subtitle || service?.category || "Archidiocèse de Lomé"}
          </div>
          <h1>{title}</h1>
          <p>{intro}</p>
        </div>
        <PastoralArt key={symbol} name={symbol} />
      </div>
    </header>
  );
}
export default function ServicePage(props: ComponentProps<typeof SectionPage>) {
  const path = useLocation().pathname.replace(/\/$/, "");
  const current = servicesIndex.findIndex((s) => s.href === path);
  const next = servicesIndex[(current + 1) % servicesIndex.length];
  return (
    <div className="services-shell">
      <Seo
        title={props.title + " — Archidiocèse de Lomé"}
        description={props.intro || props.subtitle || props.title}
      />
      <Navbar />
      <ServiceHero {...props} />
      <main id="contenu" className="service-wrap service-body">
        <div className="flex flex-wrap items-center gap-4 justify-between mb-9">
          <BackButton />
          <Link className="service-link" to="/archidiocese/services">
            Tous les services
          </Link>
        </div>
        {props.children}
        <nav className="service-end" aria-label="Poursuivre la visite">
          <Link to="/contact">Nous contacter</Link>
          <Link to={next.href}>
            {next.title} <ArrowRight size={17} />
          </Link>
        </nav>
      </main>
      <Footer />
    </div>
  );
}
