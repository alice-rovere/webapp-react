import { useState } from "react";
import GlassyCard from "../../ui/GlassyCard";
import { useNavigate } from "react-router";
import LinkButton from "../../ui/LinkButton";
const endpoint = import.meta.env.VITE_API_URL;

export default function DeleteDiveSite({ id }) {
  const [modal, setModal] = useState(false);
  const [hasConfirmed, setHasConfirmed] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  function handleDelete(e) {
    e.preventDefault();
    setError("");

    setModal(true);
  }
  async function handleConfirmed() {
    setHasConfirmed(true);
    try {
      const response = await fetch(`${endpoint}/diveSites/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        throw new Error("Errore durante l’eliminazione");
      }
      setModal(false);
      navigate("/dive-sites");
    } catch (e) {
      setHasConfirmed(false);
      setModal(false);
      setError(e.message);
    }
  }

  return (
    <>
      <form onSubmit={handleDelete}>
        <button type="submit" className="inline">
          Elimina questo sito
        </button>
      </form>

      {modal && (
        <div className="fixed inset-0 w-screen h-screen bg-black/50 flex justify-center items-center z-50">
          <GlassyCard
            title="Elimina questo sito"
            description="Sei sicuro di voler eliminare questo punto di immersione? L'azione è irreversibile."
          >
            <div className="flex justify-evenly mt-6 ">
              <button
                className="bg-accent px-6 py-2.5 sm:py-3 rounded-xl text-surface cursor-pointer disabled:cursor-not-allowed"
                type="button"
                onClick={handleConfirmed}
                disabled={hasConfirmed}
              >
                {hasConfirmed ? "Eliminazione..." : "Sì, elimina"}
              </button>

              <button
                className="bg-surface px-6 py-2.5 sm:py-3 rounded-xl  text-ink cursor-pointer disabled:cursor-not-allowed"
                disabled={hasConfirmed}
                type="button"
                onClick={() => setModal(false)}
              >
                Annulla
              </button>
            </div>
          </GlassyCard>
        </div>
      )}
      {error && (
        <div className="fixed inset-0 w-screen h-screen bg-black/50 flex justify-center items-center z-50">
          <GlassyCard title="Ops, qualcosa è andato storto" description={error}>
            <LinkButton linkTo="/dive-sites" text="Ho capito" />
          </GlassyCard>
        </div>
      )}
    </>
  );
}
