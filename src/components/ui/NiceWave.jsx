export default function NiceWave({ path }) {
  return (
    <div className="absolute -bottom-px inset-x-0 z-10 pointer-events-none">
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="w-full h-10 sm:h-16 block fill-canvas"
      >
        <path d={path} />
      </svg>
    </div>
  );
}

// Curva singola ampia e minimalista:  M0,30 C420,115 1020,115 1440,30 L1440,120 L0,120 Z

// Doppia onda morbida a ritmo:  M0,80 C240,20 480,20 720,70 C960,120 1200,120 1440,40 L1440,120 L0,120 Z
