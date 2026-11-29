import DiveSiteHero from "../components/dive-sites/DiveSiteHero";
import DiveSiteCard from "../components/dive-sites/DiveSiteCard";
import { useState, useEffect } from "react";
import GlassyCard from "../components/ui/GlassyCard";
import LinkButton from "../components/ui/LinkButton";

export default function DiveSitesPage() {
  const [diveSites, setDiveSites] = useState([]);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchDiveSites() {
      try {
        setIsLoading(true);
        const response = await fetch(
          "http://localhost:3000/diveSites/?limit=20",
        ); //da capire come implementare la seconda chiamata con altri 20...
        const data = await response.json();
        console.log(data);
        setDiveSites(data);
      } catch (error) {
        console.log(error.message);
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    }
    fetchDiveSites();
  }, []);

  return (
    <div className="page-wrapper">
      <DiveSiteHero numberOfCard={diveSites.length} />
      {isLoading && <p className="text-center">Caricamento...</p>}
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
      <section className="app-container py-3  ">
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {diveSites.map((site) => (
            <li key={site.id}>
              <DiveSiteCard
                name={site.name}
                location={site.location}
                category={site.category.name}
                icon={site.category.iconUrl}
              />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
//implementare category ID con fetch per la category model
