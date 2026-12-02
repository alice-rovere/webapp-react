import { useParams } from "react-router";
import DiveSiteHero from "../components/features/dive-sites/DiveSiteHero";
import InfoCard from "../components/ui/InfoCard";
import { useState, useEffect } from "react";
import BubbleLoader from "../components/ui/BubbleLoader";
import GlassyCard from "../components/ui/GlassyCard";
import LinkButton from "../components/ui/LinkButton";
const endpoint = import.meta.env.VITE_API_URL;

export default function SingleDiveSitePage() {
  const { id } = useParams();
  const [diveSite, setDiveSite] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchDiveSite() {
      try {
        setIsLoading(true);
        await new Promise((res) => setTimeout(res, 5000));
        setError("");
        const response = await fetch(`${endpoint}/diveSites/${id}`);
        if (!response.ok) {
          throw new Error(`Errore HTTP: ${response.status}`);
        }
        const data = await response.json();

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
      <DiveSiteHero
        title={`Single dive number ${id}`}
        subtitle="Dettaglio del sito di immersione"
        imgAlt="Pesciolini"
        imgSrc="/images/hero-dive4.jpg"
      />
      <div className="flex justify-evenly mt-6 ">
        <LinkButton
          className="inline"
          text="Modifica questo sito"
          linkTo="/new-dive-site"
        />
        <LinkButton
          className="inline"
          text="Elimina questo sito"
          linkTo="/new-dive-site"
        />
      </div>
      {isLoading && <BubbleLoader label="Caricamento sito di immersione..." />}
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
                      <li
                        className="p-1.5 rounded-xl text-xs font-semibold bg-surface/60 border border-white/40 text-ink/85"
                        key={index}
                      >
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
