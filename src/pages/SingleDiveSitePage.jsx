import { useParams } from "react-router";
import InfoCard from "../components/ui/InfoCard";
import { useState, useEffect } from "react";
import BubbleLoader from "../components/ui/BubbleLoader";
import LinkButton from "../components/ui/LinkButton";
import DeleteDiveSite from "../components/features/dive-sites/DeleteDiveSite";
import { getDiveSiteById } from "../services/diveSiteApi";
import ErrorState from "../components/ui/ErrorState";
import HeroSection from "../components/ui/HeroSection";
import GlassyCard from "../components/ui/GlassyCard";
import heroImage from "../assets/hero-dive4.jpg";
import { endpoint } from "../services/diveSiteApi";
import { useAuth0 } from "@auth0/auth0-react";

export default function SingleDiveSitePage() {
  const { id } = useParams();
  const [diveSite, setDiveSite] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const { isAuthenticated } = useAuth0();
  /*Inserito funzione di pulizia */

  useEffect(() => {
    let isActive = true;

    async function fetchDiveSite() {
      try {
        setIsLoading(true);
        setError(null);
        const data = await getDiveSiteById(id);
        if (isActive) setDiveSite(data);
      } catch (err) {
        if (isActive) {
          setError({
            message: err.message,
            status: err.status,
          });
        }
      } finally {
        if (isActive) setIsLoading(false);
      }
    }
    fetchDiveSite();

    return () => {
      isActive = false;
    };
  }, [id]);

  //formattazione Booleano isNightDive e Lista Marine Life
  const isNightDiveLabel = diveSite?.isNightDive ? "Sì" : "No";
  const marineLifeList = diveSite?.marineLife
    ? diveSite.marineLife
        .split(",")
        .map((species) => species.trim())
        .filter(Boolean)
    : [];

  return (
    <div className="page-wrapper">
      <HeroSection
        imgSrc={heroImage}
        imgAlt="Pesciolini"
        waveVariant="soft"
        size="sm"
      >
        <GlassyCard
          size="sm"
          title={diveSite?.name ?? `Sito di immersione ${id}`}
          description={diveSite?.location ?? "Dettaglio del sito di immersione"}
        />
      </HeroSection>

      {isLoading && <BubbleLoader label="Caricamento sito di immersione..." />}
      {!isLoading && error && (
        <ErrorState
          headingAs="h2"
          badge={error.status === 404 ? "404" : "Ops.."}
          title={
            error.status === 404
              ? "Sito non trovato"
              : "Impossibile caricare il sito"
          }
          description={error.message}
          linkTo="/dive-sites"
          linkText="Torna ai siti"
        />
      )}
      {!isLoading && !error && diveSite && (
        <section className="app-container py-3 ">
          {isAuthenticated && (
            <div className="flex justify-between mt-6 items-center mb-3">
              <LinkButton
                className="btn-inline"
                text="Modifica questo sito"
                linkTo={`/update-dive-site/${id}`}
              />

              <DeleteDiveSite id={id} />
            </div>
          )}

          <div className="grid grid-cols-1 gap-4">
            <InfoCard
              label={diveSite.category.name}
              title="Cosa potrai aspettarti da questa immersione:"
              description={diveSite.description}
            >
              <div
                className={
                  diveSite.mapUrl
                    ? "grid grid-cols-1 md:grid-cols-2 gap-6 items-start pt-2"
                    : "pt-2"
                }
              >
                {diveSite.mapUrl && (
                  <img
                    src={
                      diveSite.mapUrl.includes("uploads")
                        ? endpoint + diveSite.mapUrl
                        : diveSite.mapUrl
                    }
                    alt="Immagine della mappa dell'immersione"
                    className="w-full max-h-80 object-contain rounded-xl"
                  />
                )}
                <div className="space-y-3">
                  <p className="text-xs sm:text-sm text-ink/75 leading-relaxed">
                    Max depth: {diveSite.maxDepth} metri
                  </p>
                  <p className="text-xs sm:text-sm text-ink/75 leading-relaxed">
                    Possibile notturna: {isNightDiveLabel}
                  </p>
                  {marineLifeList.length > 0 ? (
                    <div>
                      <h3 className="text-base font-bold text-ink">
                        Quali specie marine si possono incontrare:
                      </h3>
                      <ul
                        className=" flex flex-wrap gap-y-2 gap-x-10 pt-1
                  px-3 "
                      >
                        {marineLifeList.map((species, index) => (
                          <li className="tag-chip p-1.5" key={index}>
                            {species}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <p>Nessuna specie segnalata.</p>
                  )}
                </div>
              </div>
            </InfoCard>
          </div>
        </section>
      )}
    </div>
  );
}
