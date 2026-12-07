export default function InfoCard({
  label,
  title,
  description,
  children,
  headingAs: Heading = "h2",
}) {
  return (
    <div className="glass-panel p-5 sm:p-6 shadow-xs space-y-2">
      {label && <span className="inline-block card-eyebrow">{label}</span>}
      <Heading className="text-base font-bold text-ink capitalize">{title}</Heading>
      {description && (
        <p className="text-xs sm:text-sm text-ink/75 leading-relaxed">
          {description}
        </p>
      )}
      {children}
    </div>
  );
}
