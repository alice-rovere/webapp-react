import GlassyCard from "../components/ui/GlassyCard";

export default function NewDiveSitePage() {
  return (
    <div className="page-wrapper">
      <section className="w-full py-8 flex items-center justify-center">
        <GlassyCard
          badge="new"
          title="Inserisci info sul sito di immersione"
          description="Compila i campi per la creazione di un nuovo sito"
        >
          <form className="mt-4 space-y-4 text-left">
            {/**la console dava warning senza attributo autocomplete  https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/autocomplete#values*/}
            <div className="form-field">
              <label htmlFor="site-name" className="form-label">
                Nome del sito
              </label>
              <input
                type="text"
                id="site-name"
                autocomplete="off"
                className="form-input"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="form-field">
                <label htmlFor="site-location" className="form-label">
                  Luogo del sito
                </label>
                <input
                  type="text"
                  id="site-location"
                  autocomplete="off"
                  className="form-input"
                />
              </div>

              <div className="form-field">
                <label htmlFor="site-depth" className="form-label">
                  Massima profondità
                </label>
                <input
                  type="number"
                  id="site-depth"
                  autocomplete="off"
                  className="form-input"
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="site-description" className="form-label">
                Descrizione del sito
              </label>
              <textarea
                id="site-description"
                autocomplete="off"
                placeholder="Questa immersione offre spettacolare vista su..."
                className="form-input min-h-24 resize-y"
              ></textarea>
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              <input
                type="checkbox"
                id="night-dive"
                className="form-checkbox"
              />
              <label htmlFor="night-dive" className="form-checkbox-label">
                Si possono fare notturne qui?
              </label>
            </div>

            <div className="form-field">
              <label htmlFor="site-map" className="form-label">
                Mappa del sito, inserisci URL della mappa
              </label>
              <input
                type="text"
                id="site-map"
                autocomplete="off"
                className="form-input"
              />
            </div>

            <div className="form-field">
              <label htmlFor="site-fish" className="form-label">
                Possibili specie marine avvistabili qui
              </label>
              <input
                type="text"
                id="site-fish"
                autocomplete="off"
                className="form-input"
                placeholder="Cernie, pesci pappagallo, astrospartus,.."
              />
            </div>
          </form>
        </GlassyCard>
      </section>
    </div>
  );
}

// oggetto della post:
//   const {
//     categoryId, non nullable
//     certificationLevelId, non nullable
//   } = req.body;
