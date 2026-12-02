import GlassyCard from "../components/ui/GlassyCard";
import LinkButton from "../components/ui/LinkButton";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

export default function NotFound() {
  const [count, setCount] = useState(5);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/");
    }, 5000);
    const interval = setInterval(() => setCount((c) => c - 1), 1000);
    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, [navigate]);
  return (
    <div className="page-wrapper flex items-center justify-center min-h-[60vh]">
      <section className="flex flex-col items-center gap-6 px-4 text-center">
        <img
          src="/icons/lifebuoy.svg"
          alt="Salvagente"
          className="w-40 h-40 sm:w-52 sm:h-52 object-contain"
          style={{ animation: "bob 2.5s ease-in-out infinite" }}
        />

        <GlassyCard
          badge="404"
          title="Sei andato alla deriva"
          description="Questa pagina non esiste o è stata spostata. Torna a riva!"
        >
          <LinkButton linkTo="/" text="Torna alla home" />
        </GlassyCard>
        <p className="text-sm text-ink/50">
          Ritorno automatico tra{" "}
          <span className="font-bold text-primary">{count}s</span>
        </p>
      </section>
    </div>
  );
}
