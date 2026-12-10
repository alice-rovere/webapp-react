const CARD_SIZES = {
  lg: {
    wrapper: "max-w-sm sm:max-w-xl p-5 sm:p-9 space-y-3 sm:space-y-4",
    title: "text-xl sm:text-4xl",
    description: "text-xs sm:text-base",
  },
  sm: {
    wrapper:
      "max-w-xs sm:max-w-md px-4 py-3 sm:px-6 sm:py-4 space-y-1 sm:space-y-1.5",
    title: "text-lg sm:text-2xl",
    description: "text-xs sm:text-sm",
  },
};

function GlassyCard({ title, description, size, children }) {
  const styles = CARD_SIZES[size];
  return (
    <div
      className={`relative z-10 w-full ${styles.wrapper} glass-panel text-center shadow-lg`}
    >
      <h1
        className={`${styles.title} font-extrabold text-ink tracking-tight leading-tight`}
      >
        {title}
      </h1>
      <p className={`${styles.description} text-ink/80 leading-relaxed`}>
        {description}
      </p>
      {children}
    </div>
  );
}
// spread dell'oggetto props , forma short per definire title={title} description={description}...
export function GlassyCardLg(props) {
  return <GlassyCard size="lg" {...props} />;
}

export function GlassyCardSm(props) {
  return <GlassyCard size="sm" {...props} />;
}

export function InfoCard({ label, title, description, children }) {
  return (
    <div className="glass-panel p-5 sm:p-6 shadow-xs space-y-2">
      {label && <span className="inline-block card-eyebrow">{label}</span>}
      <h2 className="text-base font-bold text-ink capitalize">{title}</h2>
      {description && (
        <p className="text-xs sm:text-sm text-ink/75 leading-relaxed">
          {description}
        </p>
      )}
      {children}
    </div>
  );
}
