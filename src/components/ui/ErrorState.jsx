import { InfoCard } from "./Cards";
import LinkButton from "./LinkButton";

export default function ErrorState({
  label = "Ops..",
  title = "Torna in superficie..",
  description = "Qualcosa sta andando storto.. Per favore, prova più tardi.",
  linkTo = "/",
  linkText = "Torna alla HomePage",
  children,
}) {
  return (
    <section
      className="flex flex-col items-center gap-6 px-4 text-center"
      role="alert"
    >
      <InfoCard label={label} title={title} description={description}>
        {linkTo && (
          <div className="pt-2">
            <LinkButton linkTo={linkTo} text={linkText} className="btn-solid" />
          </div>
        )}
        {children}
      </InfoCard>
    </section>
  );
}

// azione di recupero LinkTo opzionale, se si passa linkTo null o "", il bottone non viene renderizzato.
