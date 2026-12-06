import { useAuth0 } from "@auth0/auth0-react";
import { Navigate, Outlet } from "react-router";
import BubbleLoader from "../components/ui/BubbleLoader";
import ErrorState from "../components/ui/ErrorState";

export default function ProtectedRoute() {
  const { isLoading, isAuthenticated, error } = useAuth0();

  if (isLoading) return <BubbleLoader label="Verifica accesso..." />;
  //error può arrivare quando Auth0 incontra un problema durante l’autenticazione, ad esempio se il login viene annullato o se Auth0 restituisce un errore al ritorno dal login.
  if (error) return <ErrorState title="Errore di autenticazione" />;
  if (!isAuthenticated) return <Navigate to="/" replace />;

  return <Outlet />;
}
