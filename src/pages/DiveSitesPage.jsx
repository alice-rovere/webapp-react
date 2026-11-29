import DiveSiteHero from "../components/dive-sites/DiveSiteHero";
import DiveSiteCard from "../components/dive-sites/DiveSiteCard";
import { useState, useEffect } from "react";
import GlassyCard from "../components/ui/GlassyCard";
import LinkButton from "../components/ui/LinkButton";
import BubbleLoader from "../components/ui/BubbleLoader";
const endpoint = import.meta.env.VITE_API_URL;

async function requestDiveSites(offset = 0) {
  await new Promise((res) => setTimeout(res, 8000));
  const response = await fetch(
    `${endpoint}/diveSites/?limit=10&offset=${offset}`,
  );
  return response.json();
}

export default function DiveSitesPage() {
  const [diveSites, setDiveSites] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [hasMore, setHasMore] = useState(true);

  async function handleLoadMore() {
    try {
      setIsLoading(true);
      setError("");
      const data = await requestDiveSites(diveSites.length);
      console.log(data);
      setDiveSites((prev) => [...prev, ...data]);
      setHasMore(data.length === 10);
    } catch (error) {
      console.log(error.message);
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    requestDiveSites(0)
      .then((data) => {
        console.log(data);
        setDiveSites(data);
        setHasMore(data.length === 10);
      })
      .catch((error) => {
        console.log(error.message);
        setError(error.message);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  return (
    <div className="page-wrapper">
      <DiveSiteHero numberOfCard={diveSites.length} />
      {isLoading && diveSites.length === 0 && (
        <BubbleLoader label="Caricamento siti di immersione..." />
      )}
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
        {hasMore && diveSites.length > 0 && (
          <div className="flex justify-center mt-6">
            <button
              type="button"
              onClick={handleLoadMore}
              disabled={isLoading}
              className="inline-block bg-primary text-white font-semibold text-xs sm:text-sm px-6 py-2.5 sm:py-3 rounded-xl hover:opacity-95 hover:shadow-md transition-all shadow-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? "Caricamento..." : "Carica altri"}
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
