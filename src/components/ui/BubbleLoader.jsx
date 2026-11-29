const BUBBLES = [
  { size: "w-3 h-3", left: "18%", duration: "2.1s", delay: "0s", accent: false },
  { size: "w-4 h-4", left: "38%", duration: "2.5s", delay: "0.45s", accent: true },
  { size: "w-2.5 h-2.5", left: "54%", duration: "1.9s", delay: "0.9s", accent: false },
  { size: "w-5 h-5", left: "66%", duration: "2.6s", delay: "0.25s", accent: false },
  { size: "w-3 h-3", left: "78%", duration: "2.2s", delay: "1.15s", accent: true },
];

/**
 * Animated scuba-bubble loader aligned with the app's glassmorphism and theme tokens.
 */
export default function BubbleLoader({
  label = "Immersione in corso...",
  variant = "glass",
}) {
  const wrapperClass =
    variant === "glass"
      ? "bg-surface/50 backdrop-blur-md border border-white/30 rounded-2xl shadow-lg px-8 py-6"
      : "px-4 py-4";

  return (
    <div
      role="status"
      aria-live="polite"
      className="flex items-center justify-center px-4 py-6"
    >
      <div className={`flex flex-col items-center gap-3 ${wrapperClass}`}>
        <div className="relative w-28 h-18 overflow-hidden" aria-hidden="true">
          {BUBBLES.map((bubble, index) => (
            <span
              key={index}
              style={{
                left: bubble.left,
                bottom: "-4px",
                "--bubble-duration": bubble.duration,
                animationDelay: bubble.delay,
              }}
              className={`animate-bubble absolute rounded-full border backdrop-blur-xs ${bubble.size} ${
                bubble.accent
                  ? "bg-accent/25 border-accent/45"
                  : "bg-primary/20 border-primary/40"
              }`}
            >
              <span className="absolute top-0.5 left-0.5 w-1/3 h-1/3 rounded-full bg-white/75" />
            </span>
          ))}
        </div>

        {label && (
          <p className="text-sm font-medium text-ink/75 tracking-wide text-center">
            {label}
          </p>
        )}
      </div>
    </div>
  );
}
