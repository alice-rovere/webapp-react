import { Link } from "react-router";
import GlassyCard from "../components/ui/GlassyCard";
import HeroSection from "../components/ui/HeroSection";

export default function AboutPage() {
  const features = [
    {
      label: "Architettura",
      title: "Catalogo Relazionale",
      desc: "Ogni sito di immersione è collegato a una categoria di fondale e al livello di brevetto richiesto.",
    },
    {
      label: "Esperienza d'uso",
      title: "Approccio Mobile-First",
      desc: "Progettata per essere consultata rapidamente anche da smartphone prima di un'uscita in mare.",
    },
    {
      label: "Design",
      title: "Grafica & Micro-interazioni",
      desc: "Icone vettoriali create su misura con Inkscape e animazioni leggere in puro CSS.",
    },
  ];

  const techStack = [
    "React & React Router",
    "Tailwind CSS v4",
    "REST API & CRUD Backend",
    "Inkscape SVG Icons",
  ];

  return (
    <div className="w-full pb-8 space-y-8">
      <HeroSection
        imgSrc="/images/hero-dive1.jpeg"
        imgAlt="Muro di barracuda"
        wavePath="M0,85 C280,5 560,115 880,65 S1320,25 1440,45 L1440,120 L0,120 Z"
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

      {/* CONTENUTO INFERIORE CENTRATO (max-w-5xl) */}
      <div className="max-w-5xl mx-auto px-4 space-y-8">
        {/* 2. PUNTI DI FORZA CON LABEL ACCENT */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
          {features.map((item) => (
            <div
              key={item.title}
              className="bg-surface/50 backdrop-blur-md border border-white/30 rounded-2xl p-5 sm:p-6 shadow-xs space-y-2"
            >
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-accent">
                {item.label}
              </span>
              <h2 className="text-base font-bold text-ink">{item.title}</h2>
              <p className="text-xs sm:text-sm text-ink/75 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </section>

        {/* 3. STACK TECNOLOGICO */}
        <section className="bg-surface/50 backdrop-blur-md border border-white/30 rounded-2xl p-5 sm:p-6 shadow-xs space-y-3">
          <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-accent">
            Stack
          </span>
          <h2 className="text-base font-bold text-ink">
            Tecnologie utilizzate
          </h2>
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
        </section>

        {/* 4. FASCIA DI CHIUSURA */}
        <section className="bg-surface/50 backdrop-blur-sm border border-white/60 rounded-2xl px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <p className="text-sm font-bold text-ink">
              Curioso di vedere i dati in azione?
            </p>
            <p className="text-xs text-ink/70">
              Esplora i punti di immersione collegati al backend.
            </p>
          </div>
          <Link
            to="/dive-sites"
            className="shrink-0 text-xs font-bold text-primary hover:underline underline-offset-4"
          >
            Vai ai Siti
          </Link>
        </section>
      </div>
    </div>
  );
}
