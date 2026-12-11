import Navbar from "@/components/Navbar";
import HeroSlider from "@/components/HeroSlider";
import LiveSection from "@/components/LiveSection";
import WelcomeSection from "@/components/WelcomeSection";
import NewsSection from "@/components/NewsSection";
import ChurchTodaySection from "@/components/ChurchTodaySection";
import AgendaSection from "@/components/AgendaSection";
import ParallaxSection from "@/components/ParallaxSection";
import QuickAccessSection from "@/components/QuickAccessSection";
import Footer from "@/components/Footer";
import TopAnnouncementBar from "@/components/TopAnnouncementBar";
import WelcomeModal from "@/components/WelcomeModal";
import EventHighlightSection from "@/components/home/EventHighlightSection";
import FeaturedNewsSection from "@/components/home/FeaturedNewsSection";
import PortalLaunchSection from "@/components/home/PortalLaunchSection";
import Seo from "@/components/Seo";


const Index = () => {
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
      <h1 className="sr-only">
        Archidiocèse de Lomé – Église catholique au Togo
      </h1>
      <TopAnnouncementBar />
      <Navbar />
      <main id="contenu">
      <HeroSlider />

      <FeaturedNewsSection />
      <EventHighlightSection />
      <ParallaxSection
        quote="Là où deux ou trois sont rassemblés en mon nom, je suis au milieu d'eux."
        reference="— Matthieu 18, 20"
        height="sm"
      />
      <WelcomeSection />
      <LiveSection />
      <NewsSection />
      <ChurchTodaySection />
      <AgendaSection />
      <ParallaxSection />
      <QuickAccessSection />
      <PortalLaunchSection />
      </main>
      <Footer />
      <WelcomeModal />
    </div>
  );
};

export default Index;
