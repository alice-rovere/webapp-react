import { useAuth0 } from "@auth0/auth0-react";
import { useState } from "react";
import BubbleLoader from "../components/ui/BubbleLoader";
import ErrorState from "../components/ui/ErrorState";

export default function SettingPage() {
  const { isAuthenticated, user, isLoading, error, logout } = useAuth0();
  const [isAbyss, setIsAbyss] = useState(
    () => document.documentElement.getAttribute("data-theme") === "abyss",
  );

  function toggleTheme() {
    if (isAbyss) {
      document.documentElement.removeAttribute("data-theme");
    } else {
      document.documentElement.setAttribute("data-theme", "abyss");
    }
    setIsAbyss(!isAbyss);
  }

  if (isLoading) {
    return <BubbleLoader label="Caricamento del profilo..." />;
  }

  if (error) {
    return (
      <div className="form-wrapper">
        <ErrorState
          title="Impossibile caricare il profilo"
          description="Si è verificato un problema con l'autenticazione. Riprova più tardi."
        />
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return (
      <div className="form-wrapper">
        <ErrorState
          title="Accesso richiesto"
          description="Effettua l'accesso per visualizzare il tuo profilo."
        />
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <div className="app-container py-8">
        <section className="glass-panel max-w-xl mx-auto p-6 sm:p-8 shadow-lg space-y-6">
          <div className="flex items-center gap-4">
            {user.picture && (
              <img
                src={user.picture}
                alt=""
                className="h-16 w-16 rounded-full object-cover"
              />
            )}
            <div>
              <span className="card-eyebrow">DeepSheep • Account</span>
              <h1 className="text-xl sm:text-2xl font-bold text-ink">
                Il tuo profilo
              </h1>
            </div>
          </div>

          <dl className="space-y-4 text-sm">
            <div>
              <dt className="font-semibold text-ink">Nome</dt>
              <dd className="text-ink/75 break-all">{user.name || "Non disponibile"}</dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">Soprannome</dt>
              <dd className="text-ink/75 break-all">{user.nickname || "Non disponibile"}</dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">Email</dt>
              <dd className="text-ink/75 break-all">{user.email || "Non disponibile"}</dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">ID utente</dt>
              <dd className="text-ink/75 break-all">{user.sub || "Non disponibile"}</dd>
            </div>
          </dl>

          <div className="space-y-2">
            <h2 className="font-semibold text-ink">Tema</h2>
            <button type="button" className="btn-secondary" onClick={toggleTheme}>
              {isAbyss ? "Passa al tema Default" : "Passa al tema Abisso"}
            </button>
          </div>

          <button
            type="button"
            className="btn-solid"
            onClick={() =>
              logout({
                logoutParams: { returnTo: window.location.origin },
              })
            }
          >
            Esci
          </button>
        </section>
      </div>
    </div>
  );
}
