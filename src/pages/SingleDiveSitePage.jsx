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

export default function SingleDiveSitePage() {
  const { id } = useParams();
  const [diveSite, setDiveSite] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchDiveSite() {
      try {
        setIsLoading(true);
        setError(null);

        const data = await getDiveSiteById(id);

        // Formattazione marineLife (se presente)
        const formattedData = {
          ...data,
          isNightDive: data.isNightDive ? "Sì" : "No",
          marineLife: data.marineLife
            ? data.marineLife
                .split(",")
                .map((species) => species.trim()) //taglia la stringa e restituisce array
                .filter(Boolean) // elimina gli elementi vuoti , "" diventano false
            : [],
        };

        setDiveSite(formattedData);
      } catch (err) {
        setError({
          message: err.message,
          status: err.status,
        });
      } finally {
        setIsLoading(false);
      }
    }
    fetchDiveSite();
  }, [id]);

  return (
    <div className="page-wrapper">
      <HeroSection
        imgSrc="/images/hero-dive4.jpg"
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
          <div className="flex justify-between mt-6 items-center mb-3">
            <LinkButton
              className="btn-inline"
              text="Modifica questo sito"
              linkTo={`/update-dive-site/${id}`}
            />

            <DeleteDiveSite id={id} />
          </div>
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
                    src={diveSite.mapUrl}
                    alt="Immagine della mappa dell'immersione"
                    className="w-full max-h-80 object-contain rounded-xl"
                  />
                )}
                <div className="space-y-3">
                  <p className="text-xs sm:text-sm text-ink/75 leading-relaxed">
                    Max depth: {diveSite.maxDepth} metri
                  </p>
                  <p className="text-xs sm:text-sm text-ink/75 leading-relaxed">
                    Possibile notturna: {diveSite.isNightDive}
                  </p>
                  {diveSite?.marineLife.length > 0 ? (
                    <div>
                      <h4 className="text-base font-bold text-ink">
                        Quali specie marine si possono incontrare:
                      </h4>
                      <ul
                        className=" flex flex-wrap gap-y-2 gap-x-10 pt-1
                  px-3 "
                      >
                        {diveSite.marineLife.map((species, index) => (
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
