import Navbar from "@/components/Navbar";
import HeroSlider from "@/components/HeroSlider";
import LiveSection from "@/components/LiveSection";
import AnnouncementSection from "@/components/AnnouncementSection";
import WelcomeSection from "@/components/WelcomeSection";
import NewsSection from "@/components/NewsSection";
import ChurchTodaySection from "@/components/ChurchTodaySection";
import AgendaSection from "@/components/AgendaSection";
import ParallaxSection from "@/components/ParallaxSection";
import QuickAccessSection from "@/components/QuickAccessSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSlider />
      <ParallaxSection
        quote="Là où deux ou trois sont rassemblés en mon nom, je suis au milieu d'eux."
        reference="— Matthieu 18, 20"
        height="sm"
      />
      <LiveSection />
      <AnnouncementSection />
      <WelcomeSection />
      <NewsSection />
      <ChurchTodaySection />
      <AgendaSection />
      <ParallaxSection />
      <QuickAccessSection />
      <Footer />
    </div>
  );
};

export default Index;
