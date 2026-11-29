import { Link } from "react-router";
const VARIANTS = {
  solid:
    "inline-block bg-primary text-white font-semibold text-xs sm:text-sm px-6 py-2.5 sm:py-3 rounded-xl hover:opacity-95 transition-opacity shadow-sm",
  inline:
    "shrink-0 text-xs font-bold text-primary hover:underline underline-offset-4",
};

export default function LinkButton({
  linkTo,
  text,
  variant = "solid",
  className = "",
}) {
  return (
    <Link
      to={linkTo}
      className={`${VARIANTS[variant]} ${className} hover:shadow-md transition-all`}
    >
      {text}
    </Link>
  );
}
