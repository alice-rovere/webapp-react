import GlassyCard from "../components/ui/GlassyCard";

import DiveSiteForm from "../components/features/dive-sites/DiveSiteForm";
import { useParams } from "react-router";

export default function UpdateDiveSitePage() {
  const { id } = useParams();
  return (
    <div className="page-wrapper">
      <section className="w-full py-8 flex items-center justify-center">
        <GlassyCard
          title={`Modifica le info sul sito di immersione numero ${id}`}
          description="Compila i campi per la modifica del sito"
        >
          <DiveSiteForm updateId={id} />
        </GlassyCard>
      </section>
    </div>
  );
}
