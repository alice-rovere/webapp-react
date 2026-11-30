export default function InfoCard({ label, title, description, children }) {
  return (
    <div className="bg-surface/50 backdrop-blur-md border border-white/30 rounded-2xl p-5 sm:p-6 shadow-xs space-y-2">
      <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-accent">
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
