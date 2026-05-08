import { useEffect, useState } from "react";
import { Navigate, Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Loader2, LogOut, Home } from "lucide-react";
import armoiries from "@/assets/armoiries-gaglo.jpg";
import { ArticlesAdmin } from "@/components/admin/ArticlesAdmin";
import { EventsAdmin } from "@/components/admin/EventsAdmin";
import { MediaAdmin } from "@/components/admin/MediaAdmin";
import { LiveAdmin } from "@/components/admin/LiveAdmin";
import { ParoissesAdmin } from "@/components/admin/ParoissesAdmin";
import { UsersAdmin } from "@/components/admin/UsersAdmin";
import { ArchbishopPostsAdmin } from "@/components/admin/ArchbishopPostsAdmin";

const AdminPage = () => {
  const { user, isEditor, isAdmin, loading, signOut } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-accent" />
      </div>
    );
  }
  if (!user) return <Navigate to="/auth" replace />;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img src={armoiries} alt="" className="w-9 h-9 object-contain" />
            <div className="hidden sm:block">
              <p className="font-serif font-bold text-navy-dark leading-tight">Administration</p>
              <p className="text-xs text-muted-foreground">Archidiocèse de Lomé</p>
            </div>
          </Link>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" asChild>
              <Link to="/"><Home className="w-4 h-4 mr-1" /> <span className="hidden sm:inline">Site</span></Link>
            </Button>
            <Button variant="outline" size="sm" onClick={signOut}>
              <LogOut className="w-4 h-4 mr-1" /> <span className="hidden sm:inline">Déconnexion</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {!isEditor ? (
          <div className="bg-card border border-border rounded-lg p-8 text-center max-w-lg mx-auto mt-12">
            <h1 className="font-serif text-2xl font-bold text-navy-dark mb-2">Accès en attente</h1>
            <p className="text-muted-foreground">
              Votre compte ({user.email}) ne dispose pas encore des permissions d'édition.
              Veuillez contacter un administrateur de l'Archidiocèse pour activer votre rôle.
            </p>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <h1 className="font-serif text-3xl font-bold text-navy-dark">Tableau de bord</h1>
              <p className="text-muted-foreground">Gérez le contenu publié sur le site.</p>
            </div>

            <Tabs defaultValue="articles" className="w-full">
              <TabsList className="flex flex-wrap h-auto justify-start gap-1 mb-6 bg-muted p-1">
                <TabsTrigger value="articles">Actualités</TabsTrigger>
                <TabsTrigger value="events">Agenda</TabsTrigger>
                <TabsTrigger value="archbishop">Coin de l'Archevêque</TabsTrigger>
                <TabsTrigger value="media">Médias</TabsTrigger>
                <TabsTrigger value="live">Live YouTube</TabsTrigger>
                <TabsTrigger value="paroisses">Paroisses</TabsTrigger>
                {isAdmin && <TabsTrigger value="users">Utilisateurs</TabsTrigger>}
              </TabsList>
              <TabsContent value="articles"><ArticlesAdmin /></TabsContent>
              <TabsContent value="events"><EventsAdmin /></TabsContent>
              <TabsContent value="archbishop"><ArchbishopPostsAdmin /></TabsContent>
              <TabsContent value="media"><MediaAdmin /></TabsContent>
              <TabsContent value="live"><LiveAdmin /></TabsContent>
              <TabsContent value="paroisses"><ParoissesAdmin /></TabsContent>
              {isAdmin && <TabsContent value="users"><UsersAdmin /></TabsContent>}
            </Tabs>
          </>
        )}
      </main>
    </div>
  );
};

export default AdminPage;
