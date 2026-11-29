import DiveSiteHero from "../components/dive-sites/DiveSiteHero";
import DiveSiteCard from "../components/dive-sites/DiveSiteCard";
import { useState, useEffect } from "react";

export default function DiveSitesPage() {
  const [diveSites, setDiveSites] = useState([]);
  // const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    async function fetchDiveSites() {
      const response = await fetch("http://localhost:3000/diveSites/?limit=20"); //da capire come implementare la seconda chiamata con altri 20...
      const data = await response.json();
      console.log(data);
      setDiveSites(data);
    }
    fetchDiveSites();
  }, []);

  return (
    <div className="page-wrapper">
      <DiveSiteHero numberOfCard={diveSites.length} />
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
