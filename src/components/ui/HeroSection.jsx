import NiceWave from "./NiceWave";

const HERO_SIZES = {
  lg: "h-80 sm:h-115 items-start pt-8",
  sm: "h-48 sm:h-56 items-center",
};

function HeroSection({ imgSrc, imgAlt, waveVariant, size, children }) {
  return (
    <NiceWave variant={waveVariant}>
      <section
        className={`relative w-full ${HERO_SIZES[size]} overflow-hidden flex justify-center px-5 pb-12 sm:px-10 sm:pb-16`}
      >
        <img
          src={imgSrc}
          alt={imgAlt}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-ink/20" />

        {children}
      </section>
    </NiceWave>
  );
}

export function HeroSectionLg(props) {
  return <HeroSection size="lg" {...props} />;
}
export function HeroSectionSm(props) {
  return <HeroSection size="sm" {...props} />;
}
