import GlassyCard from "./GlassyCard";
import LinkButton from "./LinkButton";

export default function ErrorState({
  badge = "Ops..",
  title = "Torna in superficie..",
  description = "Qualcosa sta andando storto.. Per favore, prova più tardi.",
  linkTo = "/",
  linkText = "Torna alla HomePage",
  children,
  headingAs = "h1",
}) {
  return (
    <section
      className="flex flex-col items-center gap-6 px-4 text-center"
      role="alert"
    >
      <GlassyCard
        badge={badge}
        title={title}
        description={description}
        headingAs={headingAs}
      >
        {linkTo && (
          <div className="pt-2">
            <LinkButton linkTo={linkTo} text={linkText} className="btn-solid" />
          </div>
        )}
        {children}
      </GlassyCard>
    </section>
  );
}

// azione di recupero LinkTo opzionale, se si passa linkTo null o "", il bottone non viene renderizzato.
