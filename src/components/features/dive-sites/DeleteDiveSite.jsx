import { useState } from "react";
import GlassyCard from "../../ui/GlassyCard";
import { useNavigate } from "react-router";
import LinkButton from "../../ui/LinkButton";
import { deleteDiveSite } from "../../../services/diveSiteApi";
import Modal from "../../ui/Modal";
import { toast } from "react-toastify";

export default function DeleteDiveSite({ id }) {
  const [modal, setModal] = useState(false);
  const [hasConfirmed, setHasConfirmed] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  function handleDelete() {
    setError("");

    setModal(true);
  }
  async function handleConfirmed() {
    setHasConfirmed(true);
    try {
      await deleteDiveSite(id);

      setModal(false);
      navigate("/dive-sites");
      toast("Sito di immersione eliminato correttamente");
    } catch (e) {
      setHasConfirmed(false);
      setModal(false);
      setError(e.message);
    }
  }

  return (
    <>
      <button type="button" onClick={handleDelete} className="btn-inline">
        Elimina questo sito
      </button>

      {modal && (
        <Modal>
          <GlassyCard
            title="Elimina questo sito"
            description="Sei sicuro di voler eliminare questo punto di immersione? L'azione è irreversibile."
          >
            <div className="flex justify-evenly mt-6 ">
              <button
                className="btn-danger"
                type="button"
                onClick={handleConfirmed}
                disabled={hasConfirmed}
              >
                {hasConfirmed ? "Eliminazione..." : "Sì, elimina"}
              </button>

              <button
                className="btn-secondary"
                disabled={hasConfirmed}
                type="button"
                onClick={() => setModal(false)}
              >
                Annulla
              </button>
            </div>
          </GlassyCard>
        </Modal>
      )}
      {error && (
        <Modal>
          <GlassyCard title="Ops, qualcosa è andato storto" description={error}>
            <div className="flex flex-wrap justify-center gap-3 mt-4">
              <button
                type="button"
                className="btn-solid"
                onClick={() => setError("")}
              >
                Chiudi
              </button>
              <LinkButton
                linkTo="/dive-sites"
                text="Torna ai siti"
                className="btn-secondary"
              />
            </div>
          </GlassyCard>
        </Modal>
      )}
    </>
  );
}
