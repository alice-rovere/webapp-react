import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Auth0Provider } from "@auth0/auth0-react";
import { toast } from "react-toastify";

//Dopo login, auth0 esegue questa callback; se appState è justLoggedIn, appare toast i conferma.
const onRedirectCallback = (appState) => {
  if (appState?.justLoggedIn) {
    toast("Login avvenuto con successo!");
  }
};

//onRedirectCallback, appState, loginWithRedirect sono forniti da Auth0, justLoggedIn proprietà custom creata in loginPage per salvare lo stato di appenaLoggato, altrimenti il toast si sarebbe visto anche dopo un refresh di pagina

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Auth0Provider
      domain={import.meta.env.VITE_AUTH_DOMAIN}
      clientId={import.meta.env.VITE_AUTH_CLIENT_ID}
      authorizationParams={{
        // dove rimandare utente dopo login
        redirect_uri: window.location.origin,
        // specifica identificativo della api BE
        audience: import.meta.env.VITE_AUTH0_AUDIENCE,
      }}
      onRedirectCallback={onRedirectCallback}
      // per salvare i token in localstorage e rinnovarli automaticamente in background
      useRefreshTokens
      cacheLocation="localstorage"
    >
      <App />
    </Auth0Provider>
  </StrictMode>,
);
// import.meta.env = sintassi specifica di Vite per leggere le variabili d'ambiente dentro .env
