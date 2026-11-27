import { Link } from "react-router";

export default function HomePage() {
  const highlights = [
    {
      title: "Categorie di Immersione",
      desc: "Secche, pareti, relitti e grotte catalogati in modo chiaro.",
    },
    {
      title: "Livelli di Brevetto",
      desc: "Verifica subito se il sito è adatto a Open Water, Advanced o Deep.",
    },
    {
      title: "Catalogo Aggiornato",
      desc: "Consulta i dettagli tecnici o aggiungi nuovi punti al database.",
    },
  ];

  return (
    <div className="w-full">
      {/* 1. HERO FULL-WIDTH */}
      <section className="relative w-full min-h-95 sm:min-h-125 flex items-center justify-center px-6 py-8 sm:px-8 sm:py-14 overflow-hidden">
        {/* Immagine di sfondo a tutta larghezza */}
        <img
          src="/images/hero-dive.jpg"
          alt="Fondale marino con coralli e luce subacquea"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Leggero velo scuro per garantire contrasto anche con foto molto luminose */}
        <div className="absolute inset-0 bg-ink/15" />

        {/* Riquadro centrale Glassy: più compatto su mobile, ampio su desktop */}
        <div className="relative z-10 w-full max-w-sm sm:max-w-xl bg-surface/30 backdrop-blur-md border border-white/30 rounded-2xl p-5 sm:p-10 text-center shadow-lg space-y-3 sm:space-y-4">
          <span className="inline-block px-3 py-0.5 sm:px-3.5 sm:py-1 rounded-full text-[11px] sm:text-xs font-bold bg-accent text-white">
            Guida ai Siti di Immersione
          </span>

          <h1 className="text-xl sm:text-4xl font-extrabold text-ink tracking-tight leading-tight">
            Pianifica la tua prossima immersione
          </h1>

          <p className="text-xs sm:text-base text-surface/65 leading-relaxed">
            Un archivio chiaro e immediato per consultare i siti subacquei,
            controllare la profondità massima e verificare il brevetto
            richiesto.
          </p>

          <div className="pt-1 sm:pt-2">
            <Link
              to="/dive-sites"
              className="inline-block bg-primary text-white font-semibold text-xs sm:text-sm px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl hover:opacity-95 transition-opacity shadow-sm"
            >
              Esplora i Siti
            </Link>
          </div>
        </div>
      </section>

      {/* 2. SEZIONE INFERIORE  */}
      <section className="max-w-5xl mx-auto px-4 py-10 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {highlights.map((item) => (
            <div key={item.title} className="flex items-start gap-3.5">
              <div className="space-y-1.5">
                <h2 className="text-base font-bold text-ink/80">
                  {item.title}
                </h2>
                <p className="text-xs sm:text-sm text-ink/75 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
