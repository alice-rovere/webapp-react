import DiveSiteForm from "../components/features/dive-sites/DiveSiteForm";
import { GlassyCardSm } from "../components/ui";

export default function NewDiveSitePage() {
  return (
    <section className="app-container form-wrapper">
      <GlassyCardSm
        title="Nuovo sito di immersione"
        description="Compila i campi per la creazione di un nuovo sito"
      >
        <DiveSiteForm />
      </GlassyCardSm>
    </section>
  );
}
