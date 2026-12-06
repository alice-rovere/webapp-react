import BubbleLoader from "../components/ui/BubbleLoader";
import { useEffect } from "react";
import { useAuth0 } from "@auth0/auth0-react";

export default function LoginPage() {
  const { loginWithRedirect } = useAuth0();

  useEffect(() => {
    loginWithRedirect({
      appState: {
        justLoggedIn: true, //  "promemoria" per il ritorno
      },
    });
  }, [loginWithRedirect]);
  return (
    <div className="flex justify-center ">
      <BubbleLoader label="Reindirizzamento all'area riservata..." />
    </div>
  );
}
