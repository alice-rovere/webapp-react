import { Link } from "react-router";

export default function LinkButton({ linkTo, text }) {
  return (
    <div className="pt-1 sm:pt-2">
      <Link
        to={linkTo}
        className="inline-block bg-primary text-white font-semibold text-xs sm:text-sm px-6 py-2.5 sm:py-3 rounded-xl hover:opacity-95 transition-opacity shadow-sm"
      >
        {text}
      </Link>
    </div>
  );
}
