import Seo from "@/components/Seo";
import { Link } from "react-router-dom";

const NotFound = () => (
  <main id="contenu" className="flex min-h-screen items-center justify-center bg-muted px-6 text-center">
    <Seo title="Page introuvable — Archidiocèse de Lomé" noindex />
    <div>
      <h1 className="mb-4 text-4xl font-bold">Page introuvable</h1>
      <p className="mb-4">Cette adresse ne correspond à aucune page disponible.</p>
      <Link to="/" className="text-primary underline">Retour à l’accueil</Link>
    </div>
  </main>
);
export default NotFound;
