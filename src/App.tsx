import Seo from "@/components/Seo";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Suspense, useEffect } from "react";
import { lazyWithRetry } from "@/lib/lazyWithRetry";
import SkipLink from "@/components/SkipLink";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
const AnnouncePage = lazyWithRetry(() => import("./pages/AnnouncePage.tsx"));
const ArchbishopPage = lazyWithRetry(() => import("./pages/ArchbishopPage.tsx"));
const PrisePossessionCanoniquePage = lazyWithRetry(() => import("./pages/PrisePossessionCanoniquePage.tsx"));
const AnnuairePage = lazyWithRetry(() => import("./pages/organisation/AnnuairePage"));
const ParoissesPage = lazyWithRetry(() => import("./pages/ParoissesPage.tsx"));
const ArticlePage = lazyWithRetry(() => import("./pages/ArticlePage.tsx"));
const CentreMediaPage = lazyWithRetry(() => import("./pages/CentreMediaPage.tsx"));
const GaleriePage = lazyWithRetry(() => import("./pages/GaleriePage.tsx"));
const VideosPage = lazyWithRetry(() => import("./pages/VideosPage.tsx"));
const DocumentsPage = lazyWithRetry(() => import("./pages/DocumentsPage.tsx"));
const MediathequePage = lazyWithRetry(() => import("./pages/MediathequePage.tsx"));
const HistoirePage = lazyWithRetry(() => import("./pages/HistoirePage.tsx"));
const OrganisationPage = lazyWithRetry(() => import("./pages/OrganisationPage.tsx"));
const NominationsPage = lazyWithRetry(() => import("./pages/NominationsPage.tsx"));
const ServicesDiocesainsPage = lazyWithRetry(() => import("./pages/ServicesDiocesainsPage.tsx"));
const ContactPage = lazyWithRetry(() => import("./pages/ContactPage.tsx"));
const ConfidentialitePage = lazyWithRetry(() => import("./pages/ConfidentialitePage.tsx"));
const ConditionsUtilisationPage = lazyWithRetry(() => import("./pages/ConditionsUtilisationPage.tsx"));
const OeuvresPage = lazyWithRetry(() => import("./pages/OeuvresPage.tsx"));
const ContribuerPage = lazyWithRetry(() => import("./pages/ContribuerPage.tsx"));
const RessourcesPage = lazyWithRetry(() => import("./pages/RessourcesPage.tsx"));
const CuriePage = lazyWithRetry(() => import("./pages/organisation/CuriePage.tsx"));
const ConseilPresbyteralPage = lazyWithRetry(() => import("./pages/organisation/ConseilPresbyteralPage.tsx"));
const CouncilPreviewPage = lazyWithRetry(() => import("./pages/organisation/CouncilPreviewPage"));
const OfficeLiturgiePage = lazyWithRetry(() => import("./pages/organisation/OfficeLiturgiePage.tsx"));
const CdaePage = lazyWithRetry(() => import("./pages/organisation/CdaePage.tsx"));
const ServicesAdministratifsPage = lazyWithRetry(() => import("./pages/services/ServicesAdministratifsPage.tsx"));
const CommunicationsPage = lazyWithRetry(() => import("./pages/services/CommunicationsPage.tsx"));
const DroitPage = lazyWithRetry(() => import("./pages/services/DroitPage.tsx"));
const CatechesePage = lazyWithRetry(() => import("./pages/services/CatechesePage.tsx"));
const PastoralesPage = lazyWithRetry(() => import("./pages/services/PastoralesPage.tsx"));
const SantePage = lazyWithRetry(() => import("./pages/services/SantePage.tsx"));
const CaritasPage = lazyWithRetry(() => import("./pages/services/CaritasPage.tsx"));
const PastoraleFamillePage = lazyWithRetry(() => import("./pages/services/PastoraleFamillePage.tsx"));
const PastoraleJeunesPretresPage = lazyWithRetry(() => import("./pages/services/PastoraleJeunesPretresPage.tsx"));
const PastoraleJeunesPage = lazyWithRetry(() => import("./pages/services/PastoraleJeunesPage.tsx"));
const OcdiPage = lazyWithRetry(() => import("./pages/services/OcdiPage.tsx"));
const EnseignementCatholiquePage = lazyWithRetry(() => import("./pages/services/EnseignementCatholiquePage.tsx"));
const VocationsPage = lazyWithRetry(() => import("./pages/services/VocationsPage.tsx"));
const MissionEtrangerPage = lazyWithRetry(() => import("./pages/services/MissionEtrangerPage.tsx"));
const LiturgiePage = lazyWithRetry(() => import("./pages/services/LiturgiePage.tsx"));
const SecretariatsGenerauxPage = lazyWithRetry(() => import("./pages/services/SecretariatsGenerauxPage.tsx"));
const OeuvresDiocesainesPage = lazyWithRetry(() => import("./pages/services/OeuvresDiocesainesPage.tsx"));
const SacrementsPage = lazyWithRetry(() => import("./pages/SacrementsPage.tsx"));
const ArchbishopCornerPage = lazyWithRetry(() => import("./pages/ArchbishopCornerPage.tsx"));
const ArchbishopPostPage = lazyWithRetry(() => import("./pages/ArchbishopPostPage.tsx"));
const ArchbishopMessagePage = lazyWithRetry(() => import("./pages/ArchbishopMessagePage.tsx"));
const EmeritePage = lazyWithRetry(() => import("./pages/EmeritePage.tsx"));
const EventPage = lazyWithRetry(() => import("./pages/EventPage.tsx"));
const NotFound = lazyWithRetry(() => import("./pages/NotFound.tsx"));
const AuthPage = lazyWithRetry(() => import("./pages/AuthPage.tsx"));
const ResetPasswordPage = lazyWithRetry(() => import("./pages/ResetPasswordPage.tsx"));
const AdminPage = lazyWithRetry(() => import("./pages/AdminPage.tsx"));
import { AuthProvider } from "./hooks/useAuth";

const queryClient = new QueryClient();

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const timer = setTimeout(() => {
        const el = document.getElementById(hash.slice(1));
        if (el) {
          el.scrollIntoView({ behavior: "auto", block: "start" });
          return;
        }
        window.scrollTo({ top: 0, behavior: "auto" });
      }, 80);
      return () => clearTimeout(timer);
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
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

const RouteFallback = () => (
  <div className="min-h-screen bg-background" role="status" aria-live="polite">
    <span className="sr-only">Chargement de la page…</span>
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
        <SkipLink />
        <ScrollToTop />
        <Analytics />
        <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/auth" element={<><Seo title="Connexion — Archidiocèse de Lomé" noindex /><AuthPage /></>} />
          <Route path="/reinitialiser-mot-de-passe" element={<><Seo title="Réinitialisation du mot de passe — Archidiocèse de Lomé" noindex /><ResetPasswordPage /></>} />
          <Route path="/admin" element={<><Seo title="Administration — Archidiocèse de Lomé" noindex /><AdminPage /></>} />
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
        </Suspense>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
