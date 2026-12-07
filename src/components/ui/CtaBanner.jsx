import LinkButton from "./LinkButton";

export default function CtaBanner({ title, subtitle, linkTo, linkText }) {
  return (
    <section className="glass-panel backdrop-blur-sm border-white/60 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
      <div>
        <p className="text-sm font-bold text-ink">{title}</p>
        <p className="text-xs text-ink/70">{subtitle}</p>
      </div>
      <LinkButton linkTo={linkTo} text={linkText} className="btn-inline" />
    </section>
  );
}
// il titolo dentro la <section> è reso con <p className="... font-bold"> invece di <h2>/<h3> per non alterare la gerarchia globale degli heading delle diverse pagine in cui il banner viene inserito!
