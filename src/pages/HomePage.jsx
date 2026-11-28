import LinkButton from "../components/ui/LinkButton";
import GlassyCard from "../components/ui/GlassyCard";
import HeroSection from "../components/ui/HeroSection";
import { highlights } from "../vars/cardInfo";
import InfoCard from "../components/ui/InfoCard";
import CtaBanner from "../components/ui/CtaBanner";
export default function HomePage() {
  return (
    <div className="page-wrapper">
      <HeroSection
        imgSrc="/images/hero-dive.jpg"
        imgAlt="Fondale marino"
        waveVariant="home"
      >
        <GlassyCard
          badge="Guida ai Siti di Immersione"
          title="Pianifica la tua prossima immersione"
          description="Un archivio chiaro e immediato per consultare i siti subacquei,
            controllare la profondità massima e verificare il brevetto
            richiesto."
        >
          <LinkButton linkTo="/dive-sites" text="Esplora i Siti" />
        </GlassyCard>
      </HeroSection>

      <div className="app-container space-y-8">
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
          title="Pronto a scoprire i fondali?"
          subtitle="Filtra per categoria o livello di brevetto."
          linkTo="/dive-sites"
          linkText="Vai al catalogo completo"
        />
      </div>
    </div>
  );
}
