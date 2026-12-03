import GlassyCard from "../components/ui/GlassyCard";

import DiveSiteForm from "../components/features/dive-sites/DiveSiteForm";

export default function NewDiveSitePage() {
  return (
    <div className="page-wrapper">
      <section className="form-wrapper">
        <GlassyCard
          title="Inserisci info sul nuovo sito di immersione"
          description="Compila i campi per la creazione di un nuovo sito"
        >
          <DiveSiteForm />
        </GlassyCard>
      </section>
    </div>
  );
}
