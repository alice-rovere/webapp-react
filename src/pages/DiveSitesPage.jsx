import DiveSiteHero from "../components/features/dive-sites/DiveSiteHero";
import DiveSiteCard from "../components/features/dive-sites/DiveSiteCard";
import { useState, useEffect } from "react";
import GlassyCard from "../components/ui/GlassyCard";
import LinkButton from "../components/ui/LinkButton";
import BubbleLoader from "../components/ui/BubbleLoader";
const endpoint = import.meta.env.VITE_API_URL;

// Funzione di fetch
async function requestDiveSites(offset = 0) {
  // await new Promise((res) => setTimeout(res, 1000));
  const response = await fetch(
    `${endpoint}/diveSites/?limit=9&offset=${offset}`,
  );
  // catturiamo se non è ok, perchè errore http e non del server!
  if (!response.ok) {
    throw new Error(`Errore HTTP: ${response.status}`);
  }
  return response.json();
}

export default function DiveSitesPage() {
  const [diveSites, setDiveSites] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [hasMore, setHasMore] = useState(true);

  /* useEffect accetta come valori ritornati solo undefined o una funzione di pulizia (cleanup), NON accetta promise come return.per questo non possiamo inserire una funzione asincrona direttamente, ma bisogna wrapparla  */
  useEffect(() => {
    async function fetchInitialData() {
      try {
        setIsLoading(true);
        setError("");
        const data = await requestDiveSites(0); // Chiama la funzione esterna con offset 0
        setDiveSites(data);
        setHasMore(data.length === 9); // avendo inserito il limit 10 nella chiamata, se tornano meno di dieci , si deduce che non ci siano altre rows da richiedere.
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    }
    fetchInitialData();
  }, []);

  // funzione collegata al click del bottone
  async function handleLoadMore() {
    try {
      setIsLoading(true);
      setError("");
      const data = await requestDiveSites(diveSites.length); // Chiama la stessa funzione esterna
      setDiveSites((prev) => [...prev, ...data]); //Quando viene passata una funzione callback al setter, React passa automaticamente come argomento il valore più recente e sicuro dello stato precedente, prev o actual, per lavorare con il valore aggiornato all'ultimo render
      setHasMore(data.length === 9);
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="page-wrapper">
      <DiveSiteHero
        title="Siti di Immersione"
        subtitle={`${diveSites.length} siti disponibili`}
        imgSrc="/images/hero-dive3.jpg"
        imgAlt="Banco di barracuda usticesi"
      />
      <div className="flex justify-center mt-6">
        <LinkButton
          className="inline"
          text="Crea nuovo sito"
          linkTo="/new-dive-site"
        />
      </div>
      {isLoading && diveSites.length === 0 && (
        <BubbleLoader label="Caricamento siti di immersione..." />
      )}
      {/**inserire opzione SE tabella divesite vuota.. */}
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
      {/* non passiamo index come key, perchè è un valore non legato all'elemento di per sè*/}
      <section className="app-container py-3  ">
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 capitalize">
          {diveSites.map((site) => (
            <li key={site.id}>
              <DiveSiteCard
                name={site.name}
                location={site.location}
                category={site.category.name}
                icon={site.category.iconUrl}
                id={site.id}
              />
            </li>
          ))}
        </ul>
        {hasMore && diveSites.length > 0 && (
          <div className="flex justify-center mt-6">
            <button
              type="button"
              onClick={handleLoadMore}
              disabled={isLoading}
              className="solid hover:shadow-md transition-all shadow-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? "Caricamento..." : "Carica altri"}
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
