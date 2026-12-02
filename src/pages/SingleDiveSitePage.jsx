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
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchDiveSite() {
      try {
        setIsLoading(true);
        await new Promise((res) => setTimeout(res, 2000));
        setError("");

        const data = await getDiveSiteById(id);

        // Formattazione marineLife (se presente)
        const formattedData = {
          ...data,
          isNightDive: data.isNightDive ? "Sì" : "No",
          marineLife: data.marineLife
            ? data.marineLife
                .split(",") //taglia la stringa e restituisce array
                .filter(Boolean) // elimina gli elementi vuoti , "" diventano false
            : [],
        };

        setDiveSite(formattedData);
        console.log(formattedData);
      } catch (err) {
        console.log(err);
        setError(err.message);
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
          title={`Single dive number ${id}`}
          description="Dettaglio del sito di immersione"
        />
      </HeroSection>

      <div className="flex justify-evenly mt-6 ">
        <LinkButton
          className="btn-inline"
          text="Modifica questo sito"
          linkTo={`/update-dive-site/${id}`}
        />

        <DeleteDiveSite id={id} />
      </div>
      {isLoading && <BubbleLoader label="Caricamento sito di immersione..." />}
      {error && <ErrorState />}
      {diveSite && (
        <section className="app-container py-3 ">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 ">
            <InfoCard
              label={diveSite.category.name}
              title={diveSite.name}
              description={diveSite.location}
            >
              <img
                src={diveSite.mapUrl}
                alt="Immagine della mappa dell'immersione"
              />
            </InfoCard>
            <InfoCard
              label="Info"
              title="Cosa potrai aspettarti da questa immersione:"
              description={diveSite.description}
            >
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
            </InfoCard>
          </div>
        </section>
      )}
    </div>
  );
}
