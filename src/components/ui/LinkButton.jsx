import { Link } from "react-router";

export default function LinkButton({ linkTo, text, className = "solid" }) {
  return (
    <Link to={linkTo} className={`${className} hover:shadow-md transition-all`}>
      {text}
    </Link>
  );
}
