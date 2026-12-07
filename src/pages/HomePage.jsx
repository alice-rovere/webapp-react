import { useState, useEffect } from "react";
import { Link } from "react-router";
import GlassyCard from "../components/ui/GlassyCard";
import HeroSection from "../components/ui/HeroSection";
import { highlights } from "../data/cardInfo";
import InfoCard from "../components/ui/InfoCard";
import CtaBanner from "../components/ui/CtaBanner";
import BubbleLoader from "../components/ui/BubbleLoader";
import DiveSiteCard from "../components/features/dive-sites/DiveSiteCard"; // controlla il path esatto
import { getDiveSites } from "../services/diveSiteApi";
import heroImage from "../assets/hero-dive.jpg";

export default function HomePage() {
  const [recentSites, setRecentSites] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [total, setTotal] = useState(null);

  useEffect(() => {
    let isActive = true;

    async function fetchRecentSites() {
      try {
        setIsLoading(true);
        const data = await getDiveSites(0, 3);
        if (isActive) {
          setRecentSites(data.diveSites);
          setTotal(data.total);
        }
      } catch {
        if (isActive) setRecentSites([]);
      } finally {
        if (isActive) setIsLoading(false);
      }
    }

    fetchRecentSites();

    return () => {
      isActive = false;
    };
  }, []);

  return (
    <div className="page-wrapper">
      <HeroSection
        imgSrc={heroImage}
        imgAlt="Fondale marino"
        waveVariant="home"
      >
        <GlassyCard
          badge="DeepSheep • Guida ai Siti di Immersione"
          title="Pianifica la tua prossima immersione"
          description="Un archivio chiaro e immediato per consultare i siti subacquei, controllare la profondità massima e verificare il brevetto richiesto."
        />
      </HeroSection>

      <div className="app-container space-y-10">
        {/* Pilastri principali */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
          {highlights.map((item) => (
            <InfoCard
              key={item.label}
              label={item.label}
              title={item.title}
              description={item.description}
            />
          ))}
        </section>

        {/* Anteprima dinamica dal DB con DiveSiteCard */}
        {isLoading && <BubbleLoader label="Esplorazione fondali..." />}

        {!isLoading && recentSites.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center justify-between px-1">
              <h2 className="text-lg sm:text-xl font-bold text-ink">
                In evidenza nel catalogo
              </h2>
              <Link
                to="/dive-sites"
                className="text-xs sm:text-sm font-semibold text-primary hover:underline"
              >
                Vedi tutti →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
              {recentSites.map((site) => (
                <DiveSiteCard
                  key={site.id}
                  headingAs="h3"
                  id={site.id}
                  name={site.name}
                  location={site.location}
                  category={site.category?.name}
                  icon={site.category?.iconUrl}
                />
              ))}
            </div>
          </section>
        )}

        <CtaBanner
          title="Curioso di vedere i dati in azione?"
          subtitle={`Esplora i ${total} punti di immersione collegati al backend.`}
          linkTo="/dive-sites"
          linkText="Vai ai Siti"
        />
      </div>
    </div>
  );
}
