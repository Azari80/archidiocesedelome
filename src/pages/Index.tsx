import { Link } from "react-router-dom";
import {
  ArrowRight,
  Church,
  BookOpen,
  CalendarDays,
  Users,
  Radio,
  Mail,
} from "lucide-react";
import { useHomeArticlesQuery } from "@/hooks/useHomeArticles";
import { selectFrontPage } from "@/lib/frontPage";
import arms from "@/assets/armoiries-gaglo.webp";
import "./home.css";
import Navbar from "@/components/Navbar";
import HeroSlider from "@/components/HeroSlider";
import LiveSection from "@/components/LiveSection";
import AgendaSection from "@/components/AgendaSection";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";

const Index = () => {
  const { data = [] } = useHomeArticlesQuery();
  const { slides, news } = selectFrontPage(data);
  return (
    <div className="min-h-screen bg-background">
      <Seo
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Archidiocèse de Lomé",
          url: "https://archidiocesedelome.tg",
          description:
            "Site officiel de l'Archidiocèse de Lomé, Église catholique au Togo.",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Lomé",
            addressCountry: "TG",
          },
        }}
      />
      <Navbar />
      <main id="contenu" className="front">
        <h1 className="sr-only">Archidiocèse de Lomé – Église catholique au Togo</h1>
        <HeroSlider slides={slides} />
        <nav className="shortcuts" aria-label="Accès rapides">
          {[
            { label: "Paroisses", Icon: Church, to: "/paroisses" },
            { label: "Sacrements", Icon: BookOpen, to: "/sacrements" },
            { label: "Annuaire", Icon: Users, to: "/organisation/annuaire" },
            { label: "Agenda", Icon: CalendarDays, to: "/#agenda" },
            { label: "Médias", Icon: Radio, to: "/centre-media" },
            { label: "Contact", Icon: Mail, to: "/contact" },
          ].map(({ label, Icon, to }) => (
            <Link key={to} to={to}>
              <Icon strokeWidth={1.5} />
              {label}
            </Link>
          ))}
        </nav>
        <section id="actualites" className="journal">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="rubric">Vie diocésaine</p>
              <h2>
                Les <em>actualités</em>
              </h2>
            </div>
            <Link to="/actualites">
              Toutes les actualités <ArrowRight size={17} />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {news.map((a) => (
              <Link key={a.slug} to={"/actualites/" + a.slug} className="story">
                {a.image && (
                  <div>
                    <img src={a.image} loading="lazy" alt="" />
                  </div>
                )}
                <p>
                  {a.category} · {a.date}
                </p>
                <h3>{a.title}</h3>
              </Link>
            ))}
          </div>
        </section>
        <section id="archidiocese" className="pastor">
          <img src={arms} alt="Armoiries de Mgr Gaglo" loading="lazy" />
          <div>
            <p className="rubric">L’Archevêque de Lomé</p>
            <h2>
              Mgr Isaac Jogues <em>Gaglo</em>
            </h2>
            <p className="font-serif italic text-2xl mt-2 mb-6" lang="la">
              « In finem dilexit eos »
            </p>
            <div className="flex flex-wrap gap-6">
              <Link to="/archeveque/coin">
                Le coin de l’Archevêque <ArrowRight size={16} />
              </Link>
              <Link to="/archeveque-de-lome">Biographie</Link>
              <Link to="/archeveque/message">Son message</Link>
            </div>
          </div>
        </section>
        <AgendaSection />
        <LiveSection />
        <div className="flex flex-wrap gap-5 justify-center text-center p-6 text-sm font-semibold">
          <Link to="/prise-de-possession-canonique">
            Revivre la prise de possession canonique du 30 mai 2026 →
          </Link>
          <Link to="/services/vocations">Découvrir les vocations →</Link>
        </div>
      </main>
      <Footer />
    </div>
  );
};
export default Index;
