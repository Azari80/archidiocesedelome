import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import AnnouncePage from "./pages/AnnouncePage.tsx";
import ArchbishopPage from "./pages/ArchbishopPage.tsx";
import ParoissesPage from "./pages/ParoissesPage.tsx";
import ArticlePage from "./pages/ArticlePage.tsx";
import HistoirePage from "./pages/HistoirePage.tsx";
import OrganisationPage from "./pages/OrganisationPage.tsx";
import NominationsPage from "./pages/NominationsPage.tsx";
import ServicesDiocesainsPage from "./pages/ServicesDiocesainsPage.tsx";
import ContactPage from "./pages/ContactPage.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      // Smooth scroll to anchor after route render
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [pathname, hash]);
  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/nomination-archeveque-lome-2026" element={<AnnouncePage />} />
          <Route path="/archeveque-de-lome" element={<ArchbishopPage />} />
          <Route path="/archidiocese/histoire" element={<HistoirePage />} />
          <Route path="/archidiocese/organisation" element={<OrganisationPage />} />
          <Route path="/archidiocese/nominations" element={<NominationsPage />} />
          <Route path="/archidiocese/services" element={<ServicesDiocesainsPage />} />
          <Route path="/paroisses" element={<ParoissesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/actualites/:slug" element={<ArticlePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
