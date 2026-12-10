import DiveSiteForm from "../components/features/dive-sites/DiveSiteForm";
import { useParams } from "react-router";
import { GlassyCardSm } from "../components/ui";

export default function UpdateDiveSitePage() {
  const { id } = useParams();
  return (
    <section className="app-container form-wrapper">
      <GlassyCardSm
        title={`Modifica le info sul sito di immersione numero ${id}`}
        description="Compila i campi per la modifica del sito"
      >
        <DiveSiteForm updateId={id} />
      </GlassyCardSm>
    </section>
  );
}
