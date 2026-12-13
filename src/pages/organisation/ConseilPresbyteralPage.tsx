import SectionPage from "./AssemblyPage";
import { useConseilPresbyteral } from "@/hooks/useConseilPresbyteral";
import { CouncilComposition } from "@/components/conseil/CouncilComposition";
import { Button } from "@/components/ui/button";

const ConseilPresbyteralPage = () => {
  const published = useConseilPresbyteral();
  return (
    <SectionPage title="Conseil presbytéral" breadcrumbs={[
      { label: "Organisation", href: "/archidiocese/organisation" },
      { label: "Conseil presbytéral" },
    ]}>
      {published.data ? <CouncilComposition data={published.data} /> :
        published.isFetching ? <p role="status">Chargement des membres du Conseil…</p> :
          <div className="space-y-4">
            <p role="status">La liste des membres du Conseil est momentanément indisponible.</p>
            <Button onClick={() => void published.refetch()}>Réessayer</Button>
          </div>}
    </SectionPage>
  );
};

export default ConseilPresbyteralPage;
