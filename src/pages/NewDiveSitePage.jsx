import { useState, useEffect } from "react";
import GlassyCard from "../components/ui/GlassyCard";
import BubbleLoader from "../components/ui/BubbleLoader";
import LinkButton from "../components/ui/LinkButton";
import { useNavigate } from "react-router";

const endpoint = import.meta.env.VITE_API_URL;
export default function NewDiveSitePage() {
  const [category, setCategory] = useState([]);
  const [certLevel, setCertLevel] = useState([]);

  const [fields, setFields] = useState({
    name: "",
    location: "",
    maxDepth: 40,
    description: "",
    isNightDive: false,
    mapUrl: "",
    marineLife: "",
    categoryId: "",
    certificationLevelId: "",
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    let newValue = value;
    if (type === "checkbox") {
      newValue = checked;
    } else if (
      type === "number" ||
      name === "categoryId" ||
      name === "certificationLevelId"
    ) {
      newValue = value === "" ? "" : Number(value);
    }
    setFields((actual) => ({
      ...actual,
      [name]: newValue,
    }));
  }
  async function handleSubmit(e) {
    e.preventDefault();
    try {
      setIsLoading(true);
      setError("");
      const response = await fetch(`${endpoint}/diveSites`, {
        method: "POST",
        body: JSON.stringify(fields),
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (!response.ok) {
        throw new Error(`Errore HTTP: ${response.status}`);
      }
      const data = await response.json();
      navigate(`/dive-sites/${data.id}`);
    } catch (e) {
      console.log(e.message);
      setError(e.message);
    } finally {
      setIsLoading(false);
    }
  }

  //inizialmente avevo creato due useEffect separati, ma sovrascrivevano gli stessi setter di error e loader, e partendo in sequenza(sono asincroni e non bloccanti) ci potevano essere conflitti. ora se una chiamata fallisce, entra nel catch e esce dalla funzione
  useEffect(() => {
    async function fetchFormData() {
      try {
        setIsLoading(true);
        setError("");
        // fetch e set delle categorie
        const catResponse = await fetch(`${endpoint}/categories`);
        if (!catResponse.ok) {
          throw new Error(`Errore HTTP: ${catResponse.status}`);
        }
        const catData = await catResponse.json();
        setCategory(catData);

        // 2. fetch e set dei livelli di brevetto
        const certResponse = await fetch(`${endpoint}/certificationLevels`);
        if (!certResponse.ok) {
          throw new Error(`Errore HTTP brevetti: ${certResponse.status}`);
        }
        const certData = await certResponse.json();
        setCertLevel(certData);
      } catch (err) {
        console.log(err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }
    fetchFormData();
  }, []);

  return (
    <div className="page-wrapper">
      <section className="w-full py-8 flex items-center justify-center">
        {isLoading && <BubbleLoader label="Caricamento dati dal db..." />}
        {error && (
          <section className="flex flex-col items-center gap-6 px-4 text-center">
            <GlassyCard
              badge="Ops.."
              title="Torna in superficie.."
              description="Qualcosa sta andando storto..Per favore, prova più tardi"
            >
              <LinkButton
                linkTo="/"
                text="Torna alla HomePage"
                variant="solid"
              />
            </GlassyCard>
          </section>
        )}
        {category.length > 0 && certLevel.length > 0 && (
          <GlassyCard
            title="Inserisci info sul nuovo sito di immersione"
            description="Compila i campi per la creazione di un nuovo sito"
          >
            <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-left">
              {/**il dev tool dava warning senza attributo autoComplete  https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/autoComplete#values*/}
              <div className="form-field">
                <label htmlFor="site-name" className="form-label">
                  Nome del sito
                </label>
                <input
                  name="name"
                  value={fields.name}
                  onChange={handleChange}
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
                    name="location"
                    value={fields.location}
                    onChange={handleChange}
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
                    name="maxDepth"
                    value={fields.maxDepth}
                    onChange={handleChange}
                    type="number"
                    min="0"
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
                  name="description"
                  value={fields.description}
                  onChange={handleChange}
                  id="site-description"
                  autoComplete="off"
                  placeholder="Questa immersione offre spettacolare vista su..."
                  className="form-input min-h-24 resize-y"
                ></textarea>
              </div>

              <div className="flex items-center gap-2.5 pt-1">
                <input
                  name="isNightDive"
                  checked={fields.isNightDive}
                  onChange={handleChange}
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
                  name="mapUrl"
                  value={fields.mapUrl}
                  onChange={handleChange}
                  type="url"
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
                  name="marineLife"
                  value={fields.marineLife}
                  onChange={handleChange}
                  type="text"
                  id="site-fish"
                  autoComplete="off"
                  className="form-input"
                  placeholder="Cernie, pesci pappagallo, astrospartus,.."
                />
              </div>

              <div className="form-field">
                <label htmlFor="site-category" className="form-label">
                  Scegli la categoria del sito
                </label>
                <select
                  name="categoryId"
                  value={fields.categoryId}
                  onChange={handleChange}
                  id="site-category"
                  autoComplete="off"
                  className="form-input"
                >
                  <option value="">-- Seleziona --</option>
                  {category.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="site-certLevel" className="form-label">
                  Scegli il brevetto minimo per questo sito
                </label>
                <select
                  name="certificationLevelId"
                  value={fields.certificationLevelId}
                  onChange={handleChange}
                  id="site-certLevel"
                  autoComplete="off"
                  className="form-input"
                >
                  <option value="">-- Seleziona --</option>
                  {certLevel.map((lev) => (
                    <option key={lev.id} value={lev.id}>
                      {lev.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="text-center mt-2.5">
                <button className="solid" type="submit">
                  Invia i dati
                </button>
              </div>
            </form>
          </GlassyCard>
        )}
      </section>
    </div>
  );
}
