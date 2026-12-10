import { InfoCard } from "./Cards";
import LinkButton from "./LinkButton";

export default function EmptyState({
  label = "Nessun risultato",
  title,
  description,
  linkTo,
  linkText,
  children,
}) {
  return (
    <div className="w-full max-w-md text-center">
      <InfoCard label={label} title={title} description={description}>
        {linkTo && linkText && (
          <div className="pt-2">
            <LinkButton linkTo={linkTo} text={linkText} className="btn-solid" />
          </div>
        )}
        {children}
      </InfoCard>
    </div>
  );
}
