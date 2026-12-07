import DiveSiteCard from "../components/features/dive-sites/DiveSiteCard";
import CategoryFilter from "../components/features/dive-sites/CategoryFilter";
import { useState, useEffect } from "react";

import LinkButton from "../components/ui/LinkButton";
import BubbleLoader from "../components/ui/BubbleLoader";
import { getDiveSites } from "../services/diveSiteApi";
import ErrorState from "../components/ui/ErrorState";
import HeroSection from "../components/ui/HeroSection";
import GlassyCard from "../components/ui/GlassyCard";
import heroImage from "../assets/hero-dive3.jpg";
import { useAuth0 } from "@auth0/auth0-react";

export default function DiveSitesPage() {
  const [diveSites, setDiveSites] = useState([]);
  const [total, setTotal] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [hasMore, setHasMore] = useState(true);
  // null = nessun filtro ("Tutte")
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const { isAuthenticated } = useAuth0();

  /*Inserito funzione di pulizia */
  useEffect(() => {
    let isActive = true;

    async function fetchInitialData() {
      try {
        setIsLoading(true);
        setError("");
        setDiveSites([]);
        const data = await getDiveSites(0, 10, selectedCategoryId);
        if (isActive) {
          setDiveSites(data.diveSites.slice(0, 9));
          setHasMore(data.diveSites.length > 9);
          setTotal(data.total);
        } // avendo inserito il limit 10 nella chiamata, se torna numero inferiore a 9 ,non ci sono altre rows da richiedere, se torna numero uguale o superiore a 9, ce ne saranno altre.
      } catch (err) {
        if (isActive) setError(err.message);
      } finally {
        if (isActive) setIsLoading(false);
      }
    }
    fetchInitialData();

    return () => {
      isActive = false;
    };
  }, [selectedCategoryId]);

  // funzione collegata al click del bottone
  async function handleLoadMore() {
    try {
      setIsLoading(true);
      setError("");
      const data = await getDiveSites(diveSites.length, 10, selectedCategoryId);
      setDiveSites((prev) => [...prev, ...data.diveSites.slice(0, 9)]); //Quando viene passata una funzione callback al setter, React passa automaticamente come argomento il valore più recente e sicuro dello stato precedente, prev o actual, per lavorare con il valore aggiornato all'ultimo render
      setHasMore(data.diveSites.length > 9);
      setTotal(data.total);
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="page-wrapper">
      <HeroSection
        imgSrc={heroImage}
        imgAlt="Banco di barracuda usticesi"
        waveVariant="soft"
        size="sm"
      >
        <GlassyCard
          size="sm"
          title="Esplora il catalogo"
          description={`${total} siti di immersione disponibili`}
        />
      </HeroSection>

      <div className="app-container flex flex-wrap items-center gap-3 mt-6">
        {isAuthenticated && (
          <LinkButton
            className="btn-inline"
            text="Crea nuovo sito"
            linkTo="/new-dive-site"
          />
        )}

        <div className="ml-auto">
          <CategoryFilter
            selectedId={selectedCategoryId}
            onChange={setSelectedCategoryId}
          />
        </div>
      </div>
      {isLoading && diveSites.length === 0 && (
        <BubbleLoader label="Caricamento siti di immersione..." />
      )}
      {!isLoading && error && diveSites.length === 0 && (
        <ErrorState description={error} />
      )}
      {!isLoading && !error && diveSites.length === 0 && (
        <section className="app-container py-6 flex justify-center">
          {selectedCategoryId === null ? (
            <GlassyCard
              size="sm"
              title="Nessun sito disponibile"
              description="Non ci sono ancora siti di immersione nel catalogo."
            >
              <div className="pt-2">
                <LinkButton text="Crea il primo sito" linkTo="/new-dive-site" />
              </div>
            </GlassyCard>
          ) : (
            <GlassyCard
              size="sm"
              title="Nessun sito in questa categoria"
              description="Prova a scegliere un'altra categoria."
            />
          )}
        </section>
      )}
      {diveSites.length > 0 && (
        <section className="app-container py-3  ">
          <ul className="flex flex-wrap justify-center capitalize">
            {diveSites.map((site) => (
              <li key={site.id} className="w-full sm:w-1/2 lg:w-1/3 p-2">
                <DiveSiteCard
                  name={site.name}
                  location={site.location}
                  category={site.category?.name ?? "Senza categoria"}
                  icon={site.category?.iconUrl ?? ""}
                  id={site.id}
                />
              </li>
            ))}
          </ul>
          {error && (
            <p
              role="alert"
              className="mt-4 text-center text-xs sm:text-sm font-medium text-accent"
            >
              {error}
            </p>
          )}
          {hasMore && (
            <div className="flex justify-center mt-6">
              <button
                type="button"
                onClick={handleLoadMore}
                disabled={isLoading}
                className="btn-solid"
              >
                {isLoading ? "Caricamento..." : "Carica altri"}
              </button>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
