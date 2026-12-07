import { useAuth0 } from "@auth0/auth0-react";
import { Navigate, Outlet } from "react-router";
import BubbleLoader from "../components/ui/BubbleLoader";
import ErrorState from "../components/ui/ErrorState";

export default function ProtectedRoute() {
  const { isLoading, isAuthenticated, error } = useAuth0();

  if (isLoading) return <BubbleLoader label="Verifica accesso..." />;
  if (error) return <ErrorState title="Errore di autenticazione" />;
  if (!isAuthenticated) return <Navigate to="/" replace />;

  return <Outlet />;
}
// 1. fermare il flusso con isLoading, perchè èil controllo del token richiede qualche secondo
// 2. intercettare errori di Auth0
// 3. quando isLoading diventa false, e non ci sono errori, se utente non è loggato viene reindirizzato grazie al return + Navigate.
// 4. se utente è autenticato correttamente, return Outlet ( placeholder per le torre definite in app dentro il wrapper stesso)

// Usato Navigate, componente fornito da react router, perchè incapsula lo useEffect
// • useNavigate() (imperativo): Si usa in risposta a un evento dell'utente o di una chiamata asincrona (es. dopo aver inviato con successo il form di creazione).
// • <Navigate /> (dichiarativo): Si usa durante il render, quando una condizione di stato impone di mostrare subito un'altra rotta invece del componente corrente (es. route guard come ProtectedRoute o redirect da vecchi URL).
