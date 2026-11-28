import { Link } from "react-router";

export default function CtaBanner({ title, subtitle, linkTo, linkText }) {
  return (
    <section className="bg-surface/50 backdrop-blur-sm border border-white/60 rounded-2xl px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
      <div>
        <p className="text-sm font-bold text-ink">{title}</p>
        <p className="text-xs text-ink/70">{subtitle}</p>
      </div>
      <Link
        to={linkTo}
        className="shrink-0 text-xs font-bold text-primary hover:underline underline-offset-4"
      >
        {linkText}
      </Link>
    </section>
  );
}
