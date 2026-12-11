import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { BubbleLoader, ErrorState } from "../../ui";
import {
  CheckedInputField,
  FileUploadField,
  InputField,
  SelectField,
  TextAreaField,
} from "./FormFields";

import {
  createDiveSite,
  endpoint,
  getCategories,
  getCertificationLevels,
  getDiveSiteById,
  getErrorMessage,
  updateDiveSite,
} from "../../../services/diveSiteApi";
import { toast } from "react-toastify";
import { useAuth0 } from "@auth0/auth0-react";

//se la prop non viene passata, torna undefined
export default function DiveSiteForm({ updateId }) {
  const { getAccessTokenSilently } = useAuth0();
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
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Separazione degli Errori (loadError vs submitError)
  const [loadError, setLoadError] = useState("");

  // Errore di caricamento:Load error È bloccante (se non ci sono categorie/brevetti o i dati del sito da modificare, il form non può funzionare), quindi mostra <ErrorState /> al posto del form.
  const [submitError, setSubmitError] = useState("");

  // Errore di invio (submitError): È non bloccante! Il form resta montato con tutti i dati già compilati dall'utente (così non perde il lavoro fatto) e mostra un banner role="alert" richiudibile sopra il pulsante di invio.

  const navigate = useNavigate();

  //inizialmente avevo creato due useEffect separati, ma sovrascrivevano gli stessi setter di error e loader, e partendo in sequenza(sono asincroni e non bloccanti) ci potevano essere conflitti. ora se una chiamata fallisce, entra nel catch e esce dalla funzione
  // se il componente viene smontato (o cambiano le deps) prima della fine della fetch, il cleanup imposta isActive = false ed evita di aggiornare stati di un componente ormai chiuso.
  useEffect(() => {
    let isActive = true;
    async function fetchFormData() {
      try {
        setIsLoading(true);
        setLoadError("");
        // fetch e set delle categorie
        const catData = await getCategories();
        if (!isActive) return;

        setCategory(catData);
        // fetch e set dei livelli di brevetto
        const certData = await getCertificationLevels();
        if (!isActive) return;

        setCertLevel(certData);
        if (updateId) {
          const siteData = await getDiveSiteById(updateId);
          if (!isActive) return;

          setFields({
            name: siteData.name,
            location: siteData.location,
            maxDepth: siteData.maxDepth,
            description: siteData.description,
            isNightDive: Boolean(siteData.isNightDive),
            mapUrl: siteData.mapUrl ?? "",
            marineLife: siteData.marineLife ?? "",
            categoryId: siteData.category?.id ?? "",
            certificationLevelId: siteData.certificationLevel?.id ?? "",
          });
        }
      } catch (err) {
        if (isActive) setLoadError(getErrorMessage(err));
      } finally {
        if (isActive) setIsLoading(false);
      }
    }
    fetchFormData();

    return () => {
      isActive = false;
    };
  }, [updateId]);

  function handleChange(e) {
    const { name, value, type, checked, files } = e.target;
    let newValue = value;
    if (type === "checkbox") {
      newValue = checked;
    } else if (type === "file") {
      newValue = files[0];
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
    setIsSubmitting(true);
    setSubmitError("");
    try {
      let token;
      try {
        token = await getAccessTokenSilently();
      } catch {
        setSubmitError("Impossibile verificare l'accesso. Accedi di nuovo e riprova.");
        return;
      }
      const data = updateId
        ? await updateDiveSite(updateId, fields, token)
        : await createDiveSite(fields, token);
      navigate(`/dive-sites/${data?.id ?? updateId}`);
      if (updateId) {
        toast("Sito di immersione modificato correttamente");
      } else {
        toast("Sito di immersione creato correttamente");
      }
    } catch (err) {
      setSubmitError(getErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      {isLoading && <BubbleLoader label="Caricamento dati dal db..." />}
      {!isLoading && loadError && (
        <ErrorState
          description={loadError}
          linkTo="/dive-sites"
          linkText="Torna ai siti"
        />
      )}
      {!isLoading &&
        !loadError &&
        category.length > 0 &&
        certLevel.length > 0 && (
          <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-left">
            <InputField
              fieldName="name"
              fields={fields}
              handleChange={handleChange}
              required
            >
              Nome del sito
            </InputField>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField
                fieldName="location"
                fields={fields}
                handleChange={handleChange}
                required
              >
                Luogo del sito
              </InputField>

              <InputField
                fieldName="maxDepth"
                fields={fields}
                handleChange={handleChange}
                type="number"
                min="0"
                required
              >
                Massima profondità
              </InputField>
            </div>
            <TextAreaField
              fieldName="description"
              fields={fields}
              handleChange={handleChange}
              placeholder="Questa immersione offre spettacolare vista su..."
            >
              Descrizione del sito
            </TextAreaField>

            <CheckedInputField
              fieldName="isNightDive"
              fields={fields}
              handleChange={handleChange}
            >
              Si possono fare notturne qui?
            </CheckedInputField>

            <FileUploadField fieldName="mapUrl" handleChange={handleChange}>
              Mappa del sito
            </FileUploadField>
            {typeof fields.mapUrl === "string" && fields.mapUrl && (
              <img
                src={
                  fields.mapUrl.includes("uploads")
                    ? endpoint + fields.mapUrl
                    : fields.mapUrl
                }
                alt="Mappa del sito"
              />
            )}

            <InputField
              fieldName="marineLife"
              fields={fields}
              handleChange={handleChange}
              placeholder="Cernie, pesci pappagallo, astrospartus,.."
            >
              Possibili specie marine avvistabili qui
            </InputField>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <SelectField
                fieldName="categoryId"
                fields={fields}
                handleChange={handleChange}
                statoDaMappare={category}
                required
              >
                Scegli la categoria
              </SelectField>

              <SelectField
                fieldName="certificationLevelId"
                fields={fields}
                handleChange={handleChange}
                statoDaMappare={certLevel}
                required
              >
                Scegli il brevetto minimo
              </SelectField>
            </div>
            {submitError && (
              <div
                role="alert"
                className="flex items-center justify-between gap-3 rounded-xl border border-accent/40 bg-accent/10 px-4 py-3 text-xs sm:text-sm text-ink"
              >
                <span>{submitError}</span>
                <button
                  type="button"
                  onClick={() => setSubmitError("")}
                  className="btn-inline text-accent"
                >
                  Chiudi
                </button>
              </div>
            )}
            <div className="text-center mt-2.5">
              <button
                className="btn-solid"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting
                  ? "Salvataggio..."
                  : updateId
                    ? "Salva modifiche"
                    : "Invia i dati"}
              </button>
            </div>
          </form>
        )}
    </>
  );
}
