import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";
import { useState } from "react";
import { Navigate, Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  SidebarProvider,
  SidebarTrigger,
  SidebarInset,
} from "@/components/ui/sidebar";
import { Loader2, LogOut, Home, Newspaper, Calendar, MessageCircle, Image as ImageIcon, Radio, Church, Users, FileText, ScrollText, Images, ListChecks, ImageOff, Star, Tag } from "lucide-react";
import armoiries from "@/assets/armoiries-gaglo.webp";
import { ArticlesAdmin } from "@/components/admin/ArticlesAdmin";
import { EventsAdmin } from "@/components/admin/EventsAdmin";
import { MediaAdmin } from "@/components/admin/MediaAdmin";
import { LiveAdmin } from "@/components/admin/LiveAdmin";
import { ParoissesAdmin } from "@/components/admin/ParoissesAdmin";
import { UsersAdmin } from "@/components/admin/UsersAdmin";
import { ArchbishopPostsAdmin } from "@/components/admin/ArchbishopPostsAdmin";
import { ResourcesAdmin } from "@/components/admin/ResourcesAdmin";
import { NominationsAdmin } from "@/components/admin/NominationsAdmin";
import { GalleryAdmin } from "@/components/admin/GalleryAdmin";
import { TempsFortsAdmin } from "@/components/admin/TempsFortsAdmin";
import { PhotosVisibilityAdmin } from "@/components/admin/PhotosVisibilityAdmin";
import { FeaturedAdmin } from "@/components/admin/FeaturedAdmin";
import { CategoriesAdmin } from "@/components/admin/CategoriesAdmin";
import { ConseilPresbyteralAdmin } from "@/components/admin/ConseilPresbyteralAdmin";

type SectionKey = "dashboard" | "conseil" | "articles" | "featured" | "categories" | "events" | "archbishop" | "nominations" | "gallery" | "tempsforts" | "media" | "live" | "paroisses" | "resources" | "photos" | "users";

const sections: { key: SectionKey; label: string; icon: typeof Newspaper; adminOnly?: boolean }[] = [
  { key: "conseil", label: "Conseil presbytéral", icon: Users },
  { key: "articles", label: "Actualités", icon: Newspaper },
  { key: "featured", label: "À la Une", icon: Star },
  { key: "categories", label: "Catégories", icon: Tag },
  { key: "events", label: "Agenda", icon: Calendar },
  { key: "archbishop", label: "Coin de l'Archevêque", icon: MessageCircle },
  { key: "nominations", label: "Nominations", icon: ScrollText },
  { key: "gallery", label: "Galerie historique", icon: Images },
  { key: "tempsforts", label: "Temps forts", icon: ListChecks },
  { key: "media", label: "Médias", icon: ImageIcon },
  { key: "live", label: "Live YouTube", icon: Radio },
  { key: "paroisses", label: "Paroisses", icon: Church },
  { key: "resources", label: "Ressources", icon: FileText },
  { key: "photos", label: "Affichage photos", icon: ImageOff },
  { key: "users", label: "Utilisateurs", icon: Users, adminOnly: true },
];

const sectionTitles: Record<SectionKey, string> = {
  dashboard: "Tableau de bord",
  conseil: "Conseil presbytéral",
  articles: "Actualités",
  featured: "À la Une de l'accueil",
  categories: "Catégories du Centre Média",
  events: "Agenda",
  archbishop: "Coin de l'Archevêque",
  nominations: "Nominations diocésaines",
  gallery: "Une journée historique en images",
  tempsforts: "Temps forts de la journée",
  media: "Médias",
  live: "Live YouTube",
  paroisses: "Paroisses",
  resources: "Ressources",
  photos: "Affichage des photographies",
  users: "Utilisateurs",
};

const AdminPage = () => {
  const { user, isEditor, isAdmin, loading, signOut, rolesError, retryRoles } = useAuth();
  const [active, setActive] = useState<SectionKey>("dashboard");

  const changeAccount = async () => {
    try {
      const { error } = await supabase.auth.signOut({ scope: "local" });
      if (error) throw error;
    } catch {
      toast({ title: "Déconnexion impossible", description: "Veuillez réessayer.", variant: "destructive" });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-accent" />
      </div>
    );
  }
  if (!user) return <Navigate to="/auth" replace />;

  if (rolesError) return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <section role="alert" className="bg-card max-w-md rounded-lg border p-6 space-y-4">
        <h1 className="font-serif text-xl font-bold">Vérification des accès indisponible</h1>
        <p>Impossible de vérifier vos permissions. Votre compte n’a pas été modifié.</p>
        <div className="flex flex-wrap gap-2">
          <Button onClick={retryRoles}>Réessayer</Button>
          <Button variant="outline" onClick={changeAccount}>Changer de compte</Button>
          <Button asChild variant="outline"><Link to="/">Retour au site</Link></Button>
        </div>
      </section>
    </div>
  );
  if (!isEditor) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="bg-card border border-border rounded-lg p-8 text-center max-w-lg">
          <h1 className="font-serif text-2xl font-bold text-navy-dark mb-2">Accès en attente</h1>
          <p className="text-muted-foreground">
            Votre compte ({user.email}) ne dispose pas encore des permissions d'édition.
            Veuillez contacter un administrateur de l'Archidiocèse.
          </p>
          <Button className="mt-6 mr-2" onClick={changeAccount}>Changer de compte</Button>
          <Button variant="outline" className="mt-6 mr-2" onClick={retryRoles}>Réessayer</Button>
          <Button asChild variant="outline" className="mt-6">
            <Link to="/"><Home className="w-4 h-4 mr-2" /> Retour au site</Link>
          </Button>
        </div>
      </div>
    );
  }

  const visibleActive = active === "users" && !isAdmin ? "dashboard" : active;
  const renderSection = () => {
    switch (visibleActive) {
      case "dashboard": return <div className="space-y-6"><section className="rounded-xl bg-navy-dark text-white p-6"><p className="text-sm opacity-80">Administration diocésaine</p><h2 className="font-serif text-2xl font-bold mt-2">Bienvenue dans votre espace</h2><p className="mt-2 text-sm break-all">{user.email}</p></section><h2 className="font-serif text-xl font-semibold">Accès rapides</h2><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{sections.filter(s => !s.adminOnly || isAdmin).map(({key,label,icon:Icon}) => <Button key={key} variant="outline" className="h-auto min-h-16 justify-start whitespace-normal text-left gap-3" onClick={() => setActive(key)}><Icon className="w-5 h-5 shrink-0"/>{label}</Button>)}</div></div>;
      case "conseil": return <ConseilPresbyteralAdmin />;
      case "articles": return <ArticlesAdmin />;
      case "featured": return <FeaturedAdmin />;
      case "categories": return <CategoriesAdmin />;
      case "events": return <EventsAdmin />;
      case "archbishop": return <ArchbishopPostsAdmin />;
      case "nominations": return <NominationsAdmin />;
      case "gallery": return <GalleryAdmin />;
      case "tempsforts": return <TempsFortsAdmin />;
      case "media": return <MediaAdmin />;
      case "live": return <LiveAdmin />;
      case "paroisses": return <ParoissesAdmin />;
      case "resources": return <ResourcesAdmin />;
      case "photos": return <PhotosVisibilityAdmin />;
      case "users": return isAdmin ? <UsersAdmin /> : null;
    }
  };

  const visible = sections.filter((s) => !s.adminOnly || isAdmin);
  const groups = [{ label: "Accueil", keys: ["dashboard"] }, { label: "Communication", keys: ["articles","featured","categories","events","archbishop"] }, { label: "Organisation diocésaine", keys: ["conseil","nominations","paroisses"] }, { label: "Médiathèque", keys: ["gallery","tempsforts","media","live","resources","photos"] }, { label: "Administration", keys: ["users"] }];

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <Sidebar collapsible="icon" className="border-r border-gold-light/20">
          <SidebarHeader className="border-b border-gold-light/20 bg-navy-dark text-primary-foreground">
            <Link to="/" className="flex items-center gap-3 px-2 py-3">
              <img src={armoiries} alt="" className="w-10 h-10 object-contain shrink-0" />
              <div className="min-w-0 group-data-[collapsible=icon]:hidden">
                <p className="font-serif font-bold leading-tight">Administration</p>
                <p className="text-xs text-primary-foreground/65 truncate">Archidiocèse de Lomé</p>
              </div>
            </Link>
          </SidebarHeader>

          <SidebarContent className="bg-ivory">
            {groups.map(group => { const items = group.keys.flatMap(key => key === "dashboard" ? [{key: "dashboard" as SectionKey,label:"Tableau de bord",icon:Home}] : visible.filter(s => s.key === key)); return items.length ? <SidebarGroup key={group.label}>
              <SidebarGroupLabel className="text-navy-dark/60 uppercase tracking-wider text-[0.65rem] font-semibold">
                {group.label}
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {items.map(({ key, label, icon: Icon }) => (
                    <SidebarMenuItem key={key}>
                      <SidebarMenuButton
                        isActive={visibleActive === key}
                        onClick={() => setActive(key)}
                        tooltip={label}
                        className={`transition-colors ${
                          visibleActive === key
                            ? "bg-gold/15 text-gold-dark font-semibold hover:bg-gold/20"
                            : "text-navy-dark/80 hover:bg-gold/10 hover:text-gold-dark"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span>{label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup> : null; })}
          </SidebarContent>

          <SidebarFooter className="border-t border-gold-light/20 bg-ivory">
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Voir le site">
                  <Link to="/" className="text-navy-dark/80 hover:text-gold-dark">
                    <Home className="w-4 h-4" />
                    <span>Retour au site</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton onClick={signOut} tooltip="Déconnexion" className="text-destructive hover:text-destructive hover:bg-destructive/10">
                  <LogOut className="w-4 h-4" />
                  <span>Déconnexion</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset className="min-w-0">
          <header className="h-14 border-b border-border bg-card sticky top-0 z-40 flex items-center gap-3 px-4">
            <SidebarTrigger />
            <div className="h-6 w-px bg-border" />
            <h1 className="font-serif text-lg font-bold text-navy-dark">{sectionTitles[visibleActive]}</h1><span className="ml-auto text-xs font-medium rounded-full bg-navy-dark text-white px-3 py-1">{isAdmin ? "Administrateur" : "Éditeur"}</span>
          </header>
          <section key={user.id} aria-label="Contenu de l’administration" className="p-4 md:p-6 max-w-6xl mx-auto w-full">
            {renderSection()}
          </section>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
};

export default AdminPage;
