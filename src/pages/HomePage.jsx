import { Link } from "react-router";

export default function HomePage() {
  const highlights = [
    {
      label: "Fondali",
      title: "Categorie di Immersione",
      desc: "Secche, pareti, relitti e grotte catalogati in modo chiaro per tipo di fondale.",
    },
    {
      label: "Sicurezza",

      title: "Livelli di Brevetto",
      desc: "Verifica subito se il sito è adatto a Open Water, Advanced o Deep.",
    },
    {
      label: "Database",

      title: "Catalogo Aggiornato",
      desc: "Consulta le profondità massime o aggiungi nuovi punti al database.",
    },
  ];

  return (
    <div className="w-full pb-8 space-y-8">
      {/* 1. HERO FULL-WIDTH CON ONDINA SOTTO */}
      <section className="relative w-full h-[400px] sm:h-[460px] overflow-hidden flex items-center justify-center px-5 pb-12 sm:px-10 sm:pb-16">
        <img
          src="/images/hero-dive.jpg"
          alt="Fondale marino con coralli e luce subacquea"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-ink/20" />

        {/* Riquadro centrale Glassy */}
        <div className="relative z-10 w-full max-w-sm sm:max-w-xl bg-surface/50 backdrop-blur-md border border-white/30 rounded-2xl p-5 sm:p-9 text-center shadow-lg space-y-3 sm:space-y-4">
          <span className="inline-block px-3.5 py-1 rounded-full text-[11px] sm:text-xs font-bold bg-accent text-white">
            Guida ai Siti di Immersione
          </span>

          <h1 className="text-xl sm:text-4xl font-extrabold text-ink tracking-tight leading-tight">
            Pianifica la tua prossima immersione
          </h1>

          <p className="text-xs sm:text-base text-ink/80 leading-relaxed">
            Un archivio chiaro e immediato per consultare i siti subacquei,
            controllare la profondità massima e verificare il brevetto
            richiesto.
          </p>

          <div className="pt-1 sm:pt-2">
            <Link
              to="/dive-sites"
              className="inline-block bg-primary text-white font-semibold text-xs sm:text-sm px-6 py-2.5 sm:py-3 rounded-xl hover:opacity-95 transition-opacity shadow-sm"
            >
              Esplora i Siti
            </Link>
          </div>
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
        {/* 2. HIGHLIGHTS CON EFFETTO GLASSY MORBIDO */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
          {highlights.map((item) => (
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

        {/* 3. PICCOLA FASCIA DI RIEPILOGO */}
        <section className="bg-surface/50 backdrop-blur-sm border border-white/60 rounded-2xl px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <p className="text-sm font-bold text-ink">
              Pronto a scoprire i fondali?
            </p>
            <p className="text-xs text-ink/70">
              Filtra per categoria o livello di brevetto.
            </p>
          </div>
          <Link
            to="/dive-sites"
            className="shrink-0 text-xs font-bold text-primary hover:underline underline-offset-4"
          >
            Vai al catalogo completo
          </Link>
        </section>
      </div>
    </div>
  );
}
