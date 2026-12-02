export default function GlassyCard({ badge, title, description, children }) {
  return (
    <div className="relative z-10 w-full max-w-sm sm:max-w-xl bg-surface/50 backdrop-blur-md border border-white/30 rounded-2xl p-5 sm:p-9 text-center shadow-lg space-y-3 sm:space-y-4">
      {badge && (
        <span className="inline-block px-3.5 py-1 rounded-full text-[11px] sm:text-xs font-bold bg-accent text-white">
          {badge}
        </span>
      )}

      <h1 className="text-xl sm:text-4xl font-extrabold text-ink tracking-tight leading-tight">
        {title}
      </h1>

      <p className="text-xs sm:text-base text-ink/80 leading-relaxed">
        {description}
      </p>
      {children}
    </div>
  );
}
