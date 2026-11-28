import { Link } from "react-router";
import LinkButton from "../components/ui/LinkButton";
import GlassyCard from "../components/ui/GlassyCard";
import HeroSection from "../components/ui/HeroSection";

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

      <HeroSection
        imgSrc="/images/hero-dive.jpg"
        imgAlt="Fondale marino"
        wavePath="M0,40 C360,120 720,-20 1080,60 C1260,100 1380,80 1440,65 L1440,120 L0,120 Z"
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
