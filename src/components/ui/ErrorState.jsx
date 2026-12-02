import GlassyCard from "./GlassyCard";
import LinkButton from "./LinkButton";

export default function ErrorState() {
  return (
    <section className="flex flex-col items-center gap-6 px-4 text-center">
      <GlassyCard
        badge="Ops.."
        title="Torna in superficie.."
        description="Qualcosa sta andando storto..Per favore, prova più tardi"
      >
        <LinkButton linkTo="/" text="Torna alla HomePage" variant="solid" />
      </GlassyCard>
    </section>
  );
}
