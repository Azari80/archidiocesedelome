import { useParams,Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useAuth } from '@/hooks/useAuth';
import { useConseilPresbyteral } from '@/hooks/useConseilPresbyteral';
import { CouncilComposition } from '@/components/conseil/CouncilComposition';
import SectionPage from '@/components/SectionPage';
export default function CouncilPreviewPage(){
 const {id}=useParams();const {loading,isEditor,user}=useAuth();const query=useConseilPresbyteral(id,!!id&&isEditor);
 if(loading) return <p className="p-8">Vérification des droits…</p>;
 if(!user) return <Navigate to="/auth" replace/>;
 if(!isEditor) return <p className="p-8">Accès réservé aux administrateurs et éditeurs.</p>;
 return <SectionPage title="Aperçu du Conseil presbytéral" breadcrumbs={[]}><Helmet><meta name="robots" content="noindex,nofollow"/></Helmet>{query.isLoading?<p>Chargement…</p>:query.error?<p className="text-destructive">{query.error.message}</p>:query.data?<CouncilComposition data={query.data} preview/>:<p>Mandat introuvable.</p>}</SectionPage>;
}