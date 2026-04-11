import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AnnouncementSection from "@/components/AnnouncementSection";
import WelcomeSection from "@/components/WelcomeSection";
import ChurchTodaySection from "@/components/ChurchTodaySection";
import LiveSection from "@/components/LiveSection";
import AgendaSection from "@/components/AgendaSection";
import ParallaxSection from "@/components/ParallaxSection";
import NewsSection from "@/components/NewsSection";
import QuickAccessSection from "@/components/QuickAccessSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <AnnouncementSection />
      <WelcomeSection />
      <ChurchTodaySection />
      <LiveSection />
      <AgendaSection />
      <ParallaxSection />
      <NewsSection />
      <QuickAccessSection />
      <Footer />
    </div>
  );
};

export default Index;
