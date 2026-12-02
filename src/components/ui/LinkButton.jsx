import { Link } from "react-router";

export default function LinkButton({ linkTo, text, className = "btn-solid" }) {
  return (
    <Link to={linkTo} className={className}>
      {text}
    </Link>
  );
}
