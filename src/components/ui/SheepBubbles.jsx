const BUBBLES = [
  // dimensione, posizione orizzontale, durata, ritardo, variante colore
  {
    size: "w-2 h-2",
    left: "35%",
    duration: "2.1s",
    delay: "0s",
    accent: false,
  },
  {
    size: "w-3 h-3",
    left: "55%",
    duration: "2.4s",
    delay: "0.4s",
    accent: true,
  },
  {
    size: "w-1.5 h-1.5",
    left: "68%",
    duration: "1.9s",
    delay: "0.85s",
    accent: false,
  },
  {
    size: "w-3.5 h-3.5",
    left: "46%",
    duration: "2.5s",
    delay: "0.2s",
    accent: false,
  },
  {
    size: "w-2 h-2",
    left: "74%",
    duration: "2.2s",
    delay: "1.1s",
    accent: true,
  },
];

export default function SheepBubbles({
  className = "relative w-28 h-14",
  hoverOnly = false,
  count = 5,
}) {
  const visibleBubbles = BUBBLES.slice(0, count);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none overflow-hidden ${className} ${
        hoverOnly
          ? "opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-active:opacity-100 group-focus-visible:opacity-100"
          : "opacity-100"
      }`}
    >
      {visibleBubbles.map((bubble, index) => (
        <span
          key={index}
          style={{
            left: bubble.left,
            bottom: "0px",
            "--bubble-duration": bubble.duration,
            animationDelay: bubble.delay,
          }}
          className={`animate-bubble absolute rounded-full border ${bubble.size} ${
            bubble.accent
              ? "bg-accent/35 border-accent/60"
              : "bg-primary/30 border-primary/55"
          }`}
        >
          <span className="absolute top-0.5 left-0.5 w-1/3 h-1/3 rounded-full bg-white/80" />
        </span>
      ))}
    </div>
  );
}
// Ogni bolla è uno span, rounded-full con bordo e sfondo semitrasparente, e contien eun secondo span che simula il riflesso di luce.
