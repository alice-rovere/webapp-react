import {
  CtaBanner,
  GlassyCardLg,
  HeroSectionLg,
  InfoCard,
} from "../components/ui";
import { highlights } from "../data/cardInfo";
import heroImage from "../assets/hero-dive.jpg";

export default function HomePage() {
  return (
    <>
      <HeroSectionLg
        imgSrc={heroImage}
        imgAlt="Fondale marino"
        waveVariant="home"
      >
        <GlassyCardLg
          title="Pianifica la tua prossima immersione"
          description="Un archivio chiaro e immediato per consultare i siti subacquei, controllare la profondità massima e verificare il brevetto richiesto."
        />
      </HeroSectionLg>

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

        <CtaBanner
          title="Sei un Dive Center?"
          subtitle="Scopri il progetto e come immaginiamo una futura collaborazione per arricchire il catalogo."
          linkTo="/about"
          linkText="Scopri il progetto"
        />
      </div>
    </>
  );
}
