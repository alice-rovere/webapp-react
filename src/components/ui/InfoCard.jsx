export default function InfoCard({ label, title, description, children }) {
  return (
    <div className="glass-panel p-5 sm:p-6 shadow-xs space-y-2">
      <span className="inline-block card-eyebrow">
        {label}
      </span>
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
