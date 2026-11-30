import NiceWave from "./NiceWave";

export default function HeroSection({ imgSrc, imgAlt, waveVariant, children }) {
  return (
    <NiceWave variant={waveVariant}>
      <section className="relative w-full h-100 sm:h-115 overflow-hidden flex items-center justify-center px-5 pb-12 sm:px-10 sm:pb-16">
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
