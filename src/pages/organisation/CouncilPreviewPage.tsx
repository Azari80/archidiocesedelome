import { useParams,Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useAuth } from '@/hooks/useAuth';
import { useConseilPresbyteral } from '@/hooks/useConseilPresbyteral';
import { CouncilValidation } from '@/components/conseil/CouncilValidation';
import { CouncilComposition } from '@/components/conseil/CouncilComposition';
import { Tabs,TabsList,TabsTrigger,TabsContent } from '@/components/ui/tabs';
import SectionPage from '@/components/SectionPage';
export default function CouncilPreviewPage(){
 const {id}=useParams();const {loading,isEditor,user}=useAuth();const query=useConseilPresbyteral(id,!!id&&isEditor);
 if(loading) return <p className="p-8">Vérification des droits…</p>;
 if(!user) return <Navigate to="/auth" replace/>;
 if(!isEditor) return <p className="p-8">Accès réservé aux administrateurs et éditeurs.</p>;
 return <SectionPage title="Conseil presbytéral — aperçu privé" breadcrumbs={[]}><Helmet><meta name="robots" content="noindex,nofollow"/></Helmet>{query.isLoading?<p>Chargement…</p>:query.error?<p className="text-destructive">{query.error.message}</p>:query.data?<Tabs defaultValue="public"><TabsList className="flex flex-wrap h-auto justify-start"><TabsTrigger value="public">Présentation publique</TabsTrigger><TabsTrigger value="validation">Validation documentaire</TabsTrigger></TabsList><TabsContent value="public" className="mt-8"><CouncilComposition data={query.data} preview/></TabsContent><TabsContent value="validation" className="mt-8"><CouncilValidation data={query.data}/></TabsContent></Tabs>:<p>Mandat introuvable.</p>}</SectionPage>;
}