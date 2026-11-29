import { Link } from "react-router";

const endpoint = import.meta.env.VITE_API_URL;

export default function DiveSiteCard({ name, location, category, icon }) {
  return (
    <Link
      className="group flex items-center gap-4 bg-surface/50 backdrop-blur-md
             border border-white/30 rounded-2xl p-4 sm:p-5
             hover:border-primary/60 hover:shadow-md transition-all"
    >
      {/* Icona categoria */}
      <div className="shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary text-2xl">
        <img src={`${endpoint}${icon}`} alt={category.name} />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-[11px] font-bold uppercase tracking-wider text-accent">
          {category}
        </p>
        <h2 className="text-base font-bold text-ink truncate group-hover:text-primary transition-colors">
          {name}
        </h2>
        <p className="text-xs text-ink/60 flex items-center gap-1 mt-0.5">
          {location}
        </p>
      </div>

      {/* Freccia navigazione */}
      {/* <ChevronRightIcon className="shrink-0 text-ink/30 group-hover:text-primary transition-colors" /> */}
    </Link>
  );
}
