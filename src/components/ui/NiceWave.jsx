const WAVE_PRESETS = {
  soft: "M0,30 C420,115 1020,115 1440,30 L1440,120 L0,120 Z", // Curva singola ampia e minimalista
  double:
    "M0,80 C240,20 480,20 720,70 C960,120 1200,120 1440,40 L1440,120 L0,120 Z", // Doppia onda morbida a ritmo
  home: "M0,40 C360,120 720,-20 1080,60 C1260,100 1380,80 1440,65 L1440,120 L0,120 Z",
  about: "M0,85 C280,5 560,115 880,65 S1320,25 1440,45 L1440,120 L0,120 Z",
};

export default function NiceWave({ variant = "soft" }) {
  return (
    <div className="absolute -bottom-px inset-x-0 z-10 pointer-events-none">
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="w-full h-10 sm:h-16 block fill-canvas"
      >
        <path d={WAVE_PRESETS[variant] ?? WAVE_PRESETS.soft} />
      </svg>
    </div>
  );
}
