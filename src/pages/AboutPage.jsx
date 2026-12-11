import {
  CtaBanner,
  GlassyCardLg,
  HeroSectionLg,
  InfoCard,
} from "../components/ui";
import { features, roadmap, techStack } from "../data/cardInfo";
import heroImage from "../assets/hero-dive1.jpeg";

export default function AboutPage() {
  return (
    <>
      <HeroSectionLg
        imgSrc={heroImage}
        imgAlt="Muro di barracuda"
        waveVariant="about"
      >
        <GlassyCardLg
          title="Dietro le quinte dell'app"
          description="Progetto finale per il corso di AI Web Development: un catalogo aperto a tutti per esplorare i siti di immersione, gestito da un amministratore."
        />
      </HeroSectionLg>

      <div className="app-container space-y-10">
        {/* Sezione 1: Pilastri attuali */}
        <section className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
            {features.map((item) => (
              <InfoCard
                key={item.label}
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
          title="Curioso di vedere i dati in azione?"
          subtitle="Esplora i punti di immersione."
          linkTo="/dive-sites"
          linkText="Vai ai Siti"
        />
      </div>
    </>
  );
}
