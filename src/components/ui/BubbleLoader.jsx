import SheepBubbles from "./SheepBubbles";

export default function BubbleLoader({ label = "Immersione in corso..." }) {
  return (
    <div className="flex items-center justify-center px-4 py-8">
      <div className="flex flex-col items-center gap-3 glass-panel shadow-lg px-8 py-6">
        <div className="relative flex flex-col items-center" aria-hidden="true">
          <SheepBubbles className="w-28 h-14" />
          <img
            src="/icons/logo.svg"
            alt=""
            className="w-14 h-14 object-contain -mt-2"
          />
        </div>

        {label && (
          <p className="text-sm font-medium text-ink/75 tracking-wide text-center">
            {label}
          </p>
        )}
      </div>
    </div>
  );
}
