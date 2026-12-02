import { useState } from "react";
import BubbleLoader from "../../ui/BubbleLoader";
import {
  CheckedInputField,
  InputField,
  SelectField,
  TextAreaField,
} from "../../ui/FormFields";
import GlassyCard from "../../ui/GlassyCard";
import LinkButton from "../../ui/LinkButton";
import { useNavigate } from "react-router";
import { useEffect } from "react";
import {
  createDiveSite,
  getCategories,
  getCertificationLevels,
  getDiveSiteById,
  updateDiveSite,
} from "../../../services/diveSiteApi";
//se la prop non viene passata, torna undefined
export default function DiveSiteForm({ updateId }) {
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

  //inizialmente avevo creato due useEffect separati, ma sovrascrivevano gli stessi setter di error e loader, e partendo in sequenza(sono asincroni e non bloccanti) ci potevano essere conflitti. ora se una chiamata fallisce, entra nel catch e esce dalla funzione
  useEffect(() => {
    async function fetchFormData() {
      try {
        setIsLoading(true);
        setError("");
        // fetch e set delle categorie
        const catData = await getCategories();
        setCategory(catData);
        // fetch e set dei livelli di brevetto
        const certData = await getCertificationLevels();
        setCertLevel(certData);
        if (updateId) {
          const siteData = await getDiveSiteById(updateId);
          setFields({
            name: siteData.name,
            location: siteData.location,
            maxDepth: siteData.maxDepth,
            description: siteData.description,
            isNightDive: Boolean(siteData.isNightDive),
            mapUrl: siteData.mapUrl ?? "",
            marineLife: siteData.marineLife ?? "",
            categoryId: siteData.category.id,
            certificationLevelId: siteData.certificationLevel.id,
          });
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }
    fetchFormData();
  }, [updateId]);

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
      const data = updateId
        ? await updateDiveSite(updateId, fields)
        : await createDiveSite(fields);
      navigate(`/dive-sites/${data?.id ?? updateId}`);
    } catch (e) {
      console.log(e.message);
      setError(e.message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      {isLoading && <BubbleLoader label="Caricamento dati dal db..." />}
      {error && (
        <section className="flex flex-col items-center gap-6 px-4 text-center">
          <GlassyCard
            badge="Ops.."
            title="Torna in superficie.."
            description="Qualcosa sta andando storto..Per favore, prova più tardi"
          >
            <LinkButton linkTo="/" text="Torna alla HomePage" variant="solid" />
          </GlassyCard>
        </section>
      )}
      {category.length > 0 && certLevel.length > 0 && (
        <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-left">
          {/**il dev tool dava warning senza attributo autoComplete  https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/autoComplete#values*/}

          <InputField
            fieldName="name"
            fields={fields}
            handleChange={handleChange}
          >
            Nome del sito
          </InputField>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputField
              fieldName="location"
              fields={fields}
              handleChange={handleChange}
            >
              Luogo del sito
            </InputField>

            <InputField
              fieldName="maxDepth"
              fields={fields}
              handleChange={handleChange}
              type="number"
              min="0"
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

          <InputField
            fieldName="mapUrl"
            fields={fields}
            handleChange={handleChange}
            type="url"
          >
            Mappa del sito, inserisci URL della mappa
          </InputField>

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
            >
              Scegli la categoria
            </SelectField>

            <SelectField
              fieldName="certificationLevelId"
              fields={fields}
              handleChange={handleChange}
              statoDaMappare={certLevel}
            >
              Scegli il brevetto minimo
            </SelectField>
          </div>
          <div className="text-center mt-2.5">
            <button className="solid" type="submit">
              {updateId ? "Salva modifiche" : "Invia i dati"}
            </button>
          </div>
        </form>
      )}
    </>
  );
}
