import { useParams } from "react-router";

export default function SingleDiveSitePage() {
  const { id } = useParams();

  return <div>Single dive number {id}</div>;
}
