import { useState, useEffect } from "react";
import GlassyCard from "../components/ui/GlassyCard";

const endpoint = import.meta.env.VITE_API_URL;
export default function NewDiveSitePage() {
  const [category, setCategory] = useState([]);
  const [certLevel, setCertLevel] = useState([]);
  useEffect(() => {
    async function fetchCategories() {
      const response = await fetch(`${endpoint}/categories`);
      const data = await response.json();
      setCategory(data);
    }
    fetchCategories();
  }, [category]);
  useEffect(() => {
    async function fetchCategories() {
      const response = await fetch(`${endpoint}/certificationLevels`);
      const data = await response.json();
      setCertLevel(data);
    }
    fetchCategories();
  }, [certLevel]);
  return (
    <div className="page-wrapper">
      <section className="w-full py-8 flex items-center justify-center">
        <GlassyCard
          badge="new"
          title="Inserisci info sul sito di immersione"
          description="Compila i campi per la creazione di un nuovo sito"
        >
          <form className="mt-4 space-y-4 text-left">
            {/**la console dava warning senza attributo autoComplete  https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/autoComplete#values*/}
            <div className="form-field">
              <label htmlFor="site-name" className="form-label">
                Nome del sito
              </label>
              <input
                type="text"
                id="site-name"
                autoComplete="off"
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
                  autoComplete="off"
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
                  autoComplete="off"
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
                autoComplete="off"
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
                autoComplete="off"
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
                autoComplete="off"
                className="form-input"
                placeholder="Cernie, pesci pappagallo, astrospartus,.."
              />
            </div>
            {category && (
              <div className="form-field">
                <label htmlFor="site-category" className="form-label">
                  Scegli la categoria del sito
                </label>
                <select
                  id="site-category"
                  autoComplete="off"
                  className="form-input"
                >
                  {category.map((cat) => (
                    <option key={cat.id} value={cat.name}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
            )}
            {certLevel && (
              <div className="form-field">
                <label htmlFor="site-certLevel" className="form-label">
                  Scegli il brevetto minimo per questo sito
                </label>
                <select
                  id="site-certLevel"
                  autoComplete="off"
                  className="form-input"
                >
                  {certLevel.map((lev) => (
                    <option key={lev.id} value={lev.name}>
                      {lev.name}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </form>
        </GlassyCard>
      </section>
    </div>
  );
}
