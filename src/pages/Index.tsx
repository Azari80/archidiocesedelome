import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AnnouncementSection from "@/components/AnnouncementSection";
import WelcomeSection from "@/components/WelcomeSection";
import NewsSection from "@/components/NewsSection";
import ChurchTodaySection from "@/components/ChurchTodaySection";
import AgendaSection from "@/components/AgendaSection";
import LiveSection from "@/components/LiveSection";
import ParallaxSection from "@/components/ParallaxSection";
import QuickAccessSection from "@/components/QuickAccessSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <AnnouncementSection />
      <WelcomeSection />
      <NewsSection />
      <ChurchTodaySection />
      <AgendaSection />
      <LiveSection />
      <ParallaxSection />
      <QuickAccessSection />
      <Footer />
    </div>
  );
};

export default Index;
