import { Link } from "react-router";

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
      {/* 1. HERO FULL-WIDTH CON STESSA ALTEZZA DELLA HOME E ONDINA */}
      <section className="relative w-full h-[400px] sm:h-[460px] overflow-hidden flex items-center justify-center px-5 pb-12 sm:px-10 sm:pb-16">
        <img
          src="/images/hero-dive1.jpeg"
          alt="Fondale marino"
          className="absolute inset-0 w-full h-full object-cover object-bottom"
        />
        <div className="absolute inset-0 bg-ink/20" />

        {/* Riquadro centrale Glassy */}
        <div className="relative z-10 w-full max-w-sm sm:max-w-xl bg-surface/50 backdrop-blur-md border border-white/30 rounded-2xl p-5 sm:p-9 text-center shadow-lg space-y-3 sm:space-y-4">
          <span className="inline-block px-3.5 py-1 rounded-full text-[11px] sm:text-xs font-bold bg-accent text-white">
            Il Progetto
          </span>

          <h1 className="text-xl sm:text-4xl font-extrabold text-ink tracking-tight leading-tight">
            Dietro le quinte dell&apos;app
          </h1>

          <p className="text-xs sm:text-base text-ink/80 leading-relaxed">
            Progetto finale per il corso di{" "}
            <span className="font-semibold text-ink">AI Web Development</span>:
            uno strumento essenziale e veloce per esplorare e gestire siti di
            immersione.
          </p>
        </div>

        {/* Ondina inferiore fusa con lo sfondo (fill-canvas) */}
        <div className="absolute -bottom-px inset-x-0 z-10 pointer-events-none">
          <svg
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="w-full h-10 sm:h-16 block fill-canvas"
          >
            <path d="M0,40 C360,120 720,-20 1080,60 C1260,100 1380,80 1440,65 L1440,120 L0,120 Z" />
          </svg>
        </div>
      </section>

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
            Vai ai Dive Sites &rarr;
          </Link>
        </section>
      </div>
    </div>
  );
}
