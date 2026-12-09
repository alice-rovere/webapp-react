import { Link } from "react-router";
import SheepBubbles from "./SheepBubbles";

export default function Logo({ className = "flex" }) {
  return (
    <Link
      to="/"
      className={`relative group items-center gap-2.5 shrink-0 transition-transform duration-200 hover:scale-105 focus-ring rounded-lg px-1 ${className}`}
    >
      <SheepBubbles
        hoverOnly
        count={3}
        className="absolute -top-3 left-0 w-12 h-12"
      />
      <img
        src="/icons/logo.svg"
        alt=""
        className="block h-10 w-auto object-contain"
      />
      <span className="font-bold text-primary text-lg tracking-tight">
        DeepSheep
      </span>
    </Link>
  );
}

// alt ="" perchè è già espresso nel link, per evitare che venga letto due volte
