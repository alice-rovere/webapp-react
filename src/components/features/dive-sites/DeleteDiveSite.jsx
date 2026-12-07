import { useState } from "react";
import { useNavigate } from "react-router";
import { deleteDiveSite } from "../../../services/diveSiteApi";
import Modal from "../../ui/Modal";
import { toast } from "react-toastify";
import InfoCard from "../../ui/InfoCard";
import ErrorState from "../../ui/ErrorState";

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
          <InfoCard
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
          </InfoCard>
        </Modal>
      )}
      {error && (
        <Modal>
          <ErrorState
            headingAs="h2"
            title="Ops, qualcosa è andato storto"
            description={error}
            linkTo="/dive-sites"
            linkText="Torna ai siti"
          >
            <button
              type="button"
              className="btn-solid"
              onClick={() => setError("")}
            >
              Chiudi
            </button>
          </ErrorState>
        </Modal>
      )}
    </>
  );
}
