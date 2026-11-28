import GlassyCard from "../components/ui/GlassyCard";
import HeroSection from "../components/ui/HeroSection";
import { features, techStack } from "../vars/cardInfo";
import InfoCard from "../components/ui/InfoCard";
import CtaBanner from "../components/ui/CtaBanner";

export default function AboutPage() {
  return (
    <div className="page-wrapper">
      <HeroSection
        imgSrc="/images/hero-dive1.jpeg"
        imgAlt="Muro di barracuda"
        waveVariant="about"
      >
        <GlassyCard
          badge="Il Progetto"
          title="Dietro le quinte dell'app"
          description={
            <>
              Progetto finale per il corso di{" "}
              <span className="font-semibold text-ink">AI Web Development</span>
              : uno strumento essenziale e veloce per esplorare e gestire siti
              di immersione.
            </>
          }
        />
      </HeroSection>

      <div className="app-container space-y-8">
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
          {features.map((item) => (
            <InfoCard
              key={item.label}
              label={item.label}
              title={item.title}
              description={item.description}
            />
          ))}
        </section>

        <InfoCard label="Stack" title="Tecnologie utilizzate">
          <div className="flex flex-wrap gap-2 pt-1">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-surface/60 border border-white/40 text-ink/85"
              >
                {tech}
              </span>
            ))}
          </div>
        </InfoCard>

        <CtaBanner
          title=" Curioso di vedere i dati in azione?"
          subtitle="Esplora i punti di immersione collegati al backend."
          linkTo="/dive-sites"
          linkText="Vai ai Siti"
        />
      </div>
    </div>
  );
}
