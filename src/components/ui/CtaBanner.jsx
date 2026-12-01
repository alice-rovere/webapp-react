import LinkButton from "./LinkButton";

export default function CtaBanner({ title, subtitle, linkTo, linkText }) {
  return (
    <section className="bg-surface/50 backdrop-blur-sm border border-white/60 rounded-2xl px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
      <div>
        <p className="text-sm font-bold text-ink">{title}</p>
        <p className="text-xs text-ink/70">{subtitle}</p>
      </div>
      <LinkButton linkTo={linkTo} text={linkText} className="inline" />
    </section>
  );
}
