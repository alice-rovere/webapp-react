import { Link } from "react-router";
import SheepBubbles from "./SheepBubbles";

const WAVE_CLIPS = {
  soft: "M0,0 L0,0.895 C0.292,0.994 0.708,0.994 1,0.895 L1,0 Z", // Curva singola ampia e minimalista
  double:
    "M0,0 L0,0.953 C0.167,0.883 0.333,0.883 0.5,0.942 C0.667,1 0.833,1 1,0.907 L1,0 Z", // Doppia onda morbida a ritmo
  home: "M0,0 L0,0.907 C0.25,1 0.5,0.837 0.75,0.93 C0.875,0.977 0.958,0.953 1,0.936 L1,0 Z",
  about:
    "M0,0 L0,0.959 C0.194,0.866 0.389,0.994 0.611,0.936 S0.917,0.889 1,0.913 L1,0 Z",
};

export default function NiceWave({ variant = "soft", children }) {
  const clipId = `nice-wave-${variant}`;
  const path = WAVE_CLIPS[variant] ?? WAVE_CLIPS.soft;

  return (
    <div className="relative">
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d={path} />
          </clipPath>
        </defs>
      </svg>

      <div style={{ clipPath: `url(#${clipId})` }}>{children}</div>

      {/* Tondino logo agganciato sotto l'onda solo su mobile */}
      <Link
        to="/"
        aria-label="Torna alla Home"
        className="group absolute bottom-0 left-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-header/95 border border-ink/10 shadow-sm transition-transform active:scale-95 md:hidden"
      >
        <SheepBubbles count={3} className="absolute -top-7 inset-x-0 h-12" />
        <img
          src="/icons/logo.svg"
          alt="DeepSheep Logo"
          className="h-6 w-6 object-contain"
        />
      </Link>
    </div>
  );
}

// <svg>: il contenitore principale della grafica vettoriale.
// <defs> (Definitions): è il "magazzino" dell'SVG. Tutto ciò che è dentro <defs> non viene disegnato sullo schermo, ma viene salvato in memoria con un id per essere riutilizzato altrove (come maschere, gradienti o pattern).
// <clipPath id="..." clipPathUnits="objectBoundingBox">:
// • Definisce una maschera di ritaglio (clipping path): tutto ciò che cade dentro la forma del <clipPath> resta visibile; tutto ciò che cade fuori viene tagliato via (diventa trasparente).
// • clipPathUnits="objectBoundingBox": Di default gli SVG ragionano in pixel fissi (es. 100px, 500px). Con objectBoundingBox, invece, le coordinate diventano percentuali normalizzate tra 0 e 1 rispetto all'elemento HTML a cui applichi la maschera
// Comandi <path d="...">:
// 	• M = Move to (sposta il punto iniziale)
// 	• L = Line to (linea retta)
// 	• C = Cubic Bézier (curva fluida con 2 punti di controllo + punto finale)
// 	• S = Smooth Bézier (prosegue una curva in modo continuo)
// 	• Z = Close path (chiude la forma)
