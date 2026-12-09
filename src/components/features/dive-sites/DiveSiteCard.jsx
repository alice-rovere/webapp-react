import { Link } from "react-router";

const endpoint = import.meta.env.VITE_API_URL;

export default function DiveSiteCard({
  name,
  location,
  category,
  icon,
  id,
  headingAs: Heading = "h2",
}) {
  return (
    <Link
      to={`/dive-sites/${id}`}
      className="group flex items-center gap-4 glass-panel p-4 sm:p-5
             hover:border-primary/60 hover:shadow-md transition-all"
    >
      {/* Icona */}
      <div className="shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary text-2xl">
        {icon && <img src={`${endpoint}${icon}`} alt={category} />}
      </div>

      {/* Info */}
      {/* Mettere min-w-0 sul contenitore flex-1 permette al blocco di restringersi fino a zero, consentendo a truncate sull'heading di tagliare correttamente i nomi lunghi con i tre puntini (...).  (flex item hanno di default min-width: auto; senza min-w-0 il titolo lungo spingerebbe fuori la card invece di troncarsi con i puntini.)*/}
      <div className="flex-1 min-w-0">
        <p className="card-eyebrow">{category}</p>
        <Heading className="text-base font-bold text-ink truncate group-hover:text-primary transition-colors">
          {name}
        </Heading>
        <p className="text-xs text-ink/60 flex items-center gap-1 mt-0.5">
          {location}
        </p>
      </div>
    </Link>
  );
}

// Dynamic Tag / Polymorphic Prop (headingAs: Heading = "h2"): Rinominando la prop headingAs in Heading (con la maiuscola, requisito obbligatorio di JSX per distinguere un componente/tag dinamico da un tag HTML letterale), il componente diventa adattabile a diversi contesti semantici (es. h2 nel catalogo, h3 in una sezione correlati) senza rompere la gerarchia dei titoli della pagina.
