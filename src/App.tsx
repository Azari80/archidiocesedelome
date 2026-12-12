import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import AnnouncePage from "./pages/AnnouncePage.tsx";
import ArchbishopPage from "./pages/ArchbishopPage.tsx";
import PrisePossessionCanoniquePage from "./pages/PrisePossessionCanoniquePage.tsx";
import AnnuairePage from "./pages/organisation/AnnuairePage";
import ParoissesPage from "./pages/ParoissesPage.tsx";
import ArticlePage from "./pages/ArticlePage.tsx";
import CentreMediaPage from "./pages/CentreMediaPage.tsx";
import GaleriePage from "./pages/GaleriePage.tsx";
import VideosPage from "./pages/VideosPage.tsx";
import DocumentsPage from "./pages/DocumentsPage.tsx";
import MediathequePage from "./pages/MediathequePage.tsx";
import HistoirePage from "./pages/HistoirePage.tsx";
import OrganisationPage from "./pages/OrganisationPage.tsx";
import NominationsPage from "./pages/NominationsPage.tsx";
import ServicesDiocesainsPage from "./pages/ServicesDiocesainsPage.tsx";
import ContactPage from "./pages/ContactPage.tsx";
import ConfidentialitePage from "./pages/ConfidentialitePage.tsx";
import ConditionsUtilisationPage from "./pages/ConditionsUtilisationPage.tsx";
import OeuvresPage from "./pages/OeuvresPage.tsx";
import ContribuerPage from "./pages/ContribuerPage.tsx";
import RessourcesPage from "./pages/RessourcesPage.tsx";
import CuriePage from "./pages/organisation/CuriePage.tsx";
import ConseilPresbyteralPage from "./pages/organisation/ConseilPresbyteralPage.tsx";
import CouncilPreviewPage from "./pages/organisation/CouncilPreviewPage";
import OfficeLiturgiePage from "./pages/organisation/OfficeLiturgiePage.tsx";
import CdaePage from "./pages/organisation/CdaePage.tsx";
import ServicesAdministratifsPage from "./pages/services/ServicesAdministratifsPage.tsx";
import CommunicationsPage from "./pages/services/CommunicationsPage.tsx";
import DroitPage from "./pages/services/DroitPage.tsx";
import CatechesePage from "./pages/services/CatechesePage.tsx";
import PastoralesPage from "./pages/services/PastoralesPage.tsx";
import SantePage from "./pages/services/SantePage.tsx";
import CaritasPage from "./pages/services/CaritasPage.tsx";
import PastoraleFamillePage from "./pages/services/PastoraleFamillePage.tsx";
import PastoraleJeunesPretresPage from "./pages/services/PastoraleJeunesPretresPage.tsx";
import PastoraleJeunesPage from "./pages/services/PastoraleJeunesPage.tsx";
import OcdiPage from "./pages/services/OcdiPage.tsx";
import EnseignementCatholiquePage from "./pages/services/EnseignementCatholiquePage.tsx";
import VocationsPage from "./pages/services/VocationsPage.tsx";
import MissionEtrangerPage from "./pages/services/MissionEtrangerPage.tsx";
import LiturgiePage from "./pages/services/LiturgiePage.tsx";
import SecretariatsGenerauxPage from "./pages/services/SecretariatsGenerauxPage.tsx";
import OeuvresDiocesainesPage from "./pages/services/OeuvresDiocesainesPage.tsx";
import SacrementsPage from "./pages/SacrementsPage.tsx";
import ArchbishopCornerPage from "./pages/ArchbishopCornerPage.tsx";
import ArchbishopPostPage from "./pages/ArchbishopPostPage.tsx";
import ArchbishopMessagePage from "./pages/ArchbishopMessagePage.tsx";
import EmeritePage from "./pages/EmeritePage.tsx";
import EventPage from "./pages/EventPage.tsx";
import NotFound from "./pages/NotFound.tsx";
import AuthPage from "./pages/AuthPage.tsx";
import ResetPasswordPage from "./pages/ResetPasswordPage.tsx";
import AdminPage from "./pages/AdminPage.tsx";
import { AuthProvider } from "./hooks/useAuth";

const queryClient = new QueryClient();

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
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

const Analytics = () => {
  const { pathname, search } = useLocation();
  useEffect(() => {
    const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
    if (typeof gtag === "function") {
      gtag("event", "page_view", {
        page_path: pathname + search,
        page_location: window.location.href,
        page_title: document.title,
      });
    }
  }, [pathname, search]);
  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
        <ScrollToTop />
        <Analytics />
        <Routes>
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/reinitialiser-mot-de-passe" element={<ResetPasswordPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/admin/conseil-presbyteral/apercu/:id" element={<CouncilPreviewPage />} />
          <Route path="/" element={<Index />} />
          <Route path="/nomination-archeveque-lome-2026" element={<AnnouncePage />} />
          <Route path="/prise-de-possession-canonique" element={<PrisePossessionCanoniquePage />} />
          <Route path="/archeveque-de-lome" element={<ArchbishopPage />} />
          <Route path="/archeveque/coin" element={<ArchbishopCornerPage />} />
          <Route path="/archeveque/coin/:slug" element={<ArchbishopPostPage />} />
          <Route path="/archeveque/message" element={<ArchbishopMessagePage />} />
          <Route path="/archeveques-emerites/:slug" element={<EmeritePage />} />
          <Route path="/administrateur-apostolique/:slug" element={<EmeritePage />} />
          <Route path="/sacrements" element={<SacrementsPage />} />
          <Route path="/agenda/:id" element={<EventPage />} />

          {/* Archidiocèse */}
          <Route path="/archidiocese/histoire" element={<HistoirePage />} />
          <Route path="/archidiocese/organisation" element={<OrganisationPage />} />
          <Route path="/archidiocese/nominations" element={<NominationsPage />} />
          <Route path="/archidiocese/services" element={<ServicesDiocesainsPage />} />

          {/* Organisation — sous-pages */}
          <Route path="/organisation/annuaire" element={<AnnuairePage />} />
          <Route path="/organisation/curie" element={<CuriePage />} />
          <Route path="/organisation/conseil-presbyteral" element={<ConseilPresbyteralPage />} />
          <Route path="/organisation/office-liturgie" element={<OfficeLiturgiePage />} />
          <Route path="/organisation/cdae" element={<CdaePage />} />

          {/* Services diocésains — sous-pages */}
          <Route path="/services/administratifs" element={<ServicesAdministratifsPage />} />
          <Route path="/services/communications" element={<CommunicationsPage />} />
          <Route path="/services/droit" element={<DroitPage />} />
          <Route path="/services/catechese" element={<CatechesePage />} />
          <Route path="/services/pastorales" element={<PastoralesPage />} />
          <Route path="/services/pastorale-famille" element={<PastoraleFamillePage />} />
          <Route path="/services/jeunes-pretres" element={<PastoraleJeunesPretresPage />} />
          <Route path="/services/pastorale-jeunes" element={<PastoraleJeunesPage />} />
          <Route path="/services/sante" element={<SantePage />} />
          <Route path="/services/ocdi" element={<OcdiPage />} />
          <Route path="/services/caritas" element={<CaritasPage />} />
          <Route path="/services/enseignement" element={<EnseignementCatholiquePage />} />
          <Route path="/services/vocations" element={<VocationsPage />} />
          <Route path="/services/missions" element={<MissionEtrangerPage />} />
          <Route path="/services/liturgie" element={<LiturgiePage />} />
          <Route path="/services/secretariats" element={<SecretariatsGenerauxPage />} />
          <Route path="/services/oeuvres" element={<OeuvresDiocesainesPage />} />

          {/* Œuvres */}
          <Route path="/oeuvres-aumoneries-institutions" element={<OeuvresPage />} />
          <Route path="/contribuer" element={<ContribuerPage />} />
          <Route path="/ressources" element={<RessourcesPage />} />

          {/* Paroisses */}
          <Route path="/paroisses" element={<ParoissesPage />} />
          <Route path="/paroisses/:slug" element={<ParoissesPage />} />

          <Route path="/contact" element={<ContactPage />} />
          <Route path="/confidentialite" element={<ConfidentialitePage />} />
          <Route path="/conditions-utilisation" element={<ConditionsUtilisationPage />} />
          <Route path="/actualites" element={<CentreMediaPage />} />
          <Route path="/centre-media" element={<MediathequePage />} />
          <Route path="/mediatheque" element={<MediathequePage />} />
          <Route path="/galerie" element={<GaleriePage />} />
          <Route path="/videos" element={<VideosPage />} />
          <Route path="/documents" element={<DocumentsPage />} />
          <Route path="/actualites/:slug" element={<ArticlePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
