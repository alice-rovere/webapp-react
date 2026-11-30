import NiceWave from "../ui/NiceWave";

export default function DiveSiteHero({ numberOfCard }) {
  return (
    <NiceWave variant="soft">
      <section className="relative w-full  h-40 sm:h-50 overflow-hidden flex items-center justify-center px-5 pb-12 sm:px-10 sm:pb-16">
        <img
          src="/images/hero-dive1.jpeg"
          alt="Foto di mare"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="relative z-10 text-center text-white space-y-1">
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Siti di Immersione
          </h1>
          <p className="text-sm sm:text-base text-white/80">
            {numberOfCard} siti disponibili
          </p>
        </div>
      </section>
    </NiceWave>
  );
}
