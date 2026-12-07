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

export default function GlassyCard({
  badge,
  title,
  description,
  size = "lg",
  children,
  headingAs: Heading = "h1",
}) {
  const styles = CARD_SIZES[size];

  return (
    <div
      className={`relative z-10 w-full ${styles.wrapper} glass-panel text-center shadow-lg`}
    >
      {badge && (
        <span className="inline-block px-3.5 py-1 rounded-full text-[11px] sm:text-xs font-bold bg-accent text-white">
          {badge}
        </span>
      )}
      <Heading
        className={`${styles.title} font-extrabold text-ink tracking-tight leading-tight`}
      >
        {title}
      </Heading>
      <p className={`${styles.description} text-ink/80 leading-relaxed`}>
        {description}
      </p>
      {children}
    </div>
  );
}
