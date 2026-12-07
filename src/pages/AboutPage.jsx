import GlassyCard from "../components/ui/GlassyCard";
import HeroSection from "../components/ui/HeroSection";
import { features, roadmap, techStack } from "../data/cardInfo";
import InfoCard from "../components/ui/InfoCard";
import CtaBanner from "../components/ui/CtaBanner";
import heroImage from "../assets/hero-dive1.jpeg";

export default function AboutPage() {
  return (
    <div className="page-wrapper">
      <HeroSection
        imgSrc={heroImage}
        imgAlt="Muro di barracuda"
        waveVariant="about"
      >
        <GlassyCard
          badge="DeepSheep • Il Progetto"
          title="Dietro le quinte dell'app"
          description={
            <>
              Progetto finale per il corso di{" "}
              <span className="font-semibold text-ink">AI Web Development</span>
              : un catalogo chiaro e veloce dedicato a tutti i subacquei per
              esplorare e gestire siti di immersione.
            </>
          }
        />
      </HeroSection>

      <div className="app-container space-y-10">
        {/* Sezione 1: Pilastri attuali */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-ink px-1">
            L&apos;idea alla base di DeepSheep
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
            {features.map((item) => (
              <InfoCard
                key={item.label}
                headingAs="h3"
                label={item.label}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
        </section>

        {/* Sezione 2: Evoluzioni future */}
        <section className="space-y-4">
          <div className="px-1">
            <h2 className="text-lg sm:text-xl font-bold text-ink">
              Dove ci porterà la corrente (Roadmap)
            </h2>
            <p className="text-xs sm:text-sm text-ink/70 mt-0.5">
              Le prossime funzionalità progettate per far crescere la
              piattaforma.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {roadmap.map((step) => (
              <InfoCard
                key={step.label}
                headingAs="h3"
                label={step.label}
                title={step.title}
                description={step.description}
              />
            ))}
          </div>
        </section>

        {/* Sezione 3: Stack Tecnologico */}
        <InfoCard label="Stack" title="Tecnologie utilizzate">
          <div className="flex flex-wrap gap-2 pt-1">
            {techStack.map((tech) => (
              <span key={tech} className="tag-chip px-3 py-1.5">
                {tech}
              </span>
            ))}
          </div>
        </InfoCard>

        <CtaBanner
          title="Sei un Dive Center?"
          subtitle="Scopri come funziona il progetto e come collaborare per arricchire il catalogo."
          linkTo="/about"
          linkText="Scopri come collaborare"
        />
      </div>
    </div>
  );
}
