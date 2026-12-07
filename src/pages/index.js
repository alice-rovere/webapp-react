export { default as AboutPage } from "./AboutPage";
export { default as DiveSitesPage } from "./DiveSitesPage";
export { default as HomePage } from "./HomePage";
export { default as LoginPage } from "./LoginPage";
export { default as NewDiveSitePage } from "./NewDiveSitePage";
export { default as NotFoundPage } from "./NotFoundPage";
export { default as SettingPage } from "./SettingPage";
export { default as SingleDiveSitePage } from "./SingleDiveSitePage";
export { default as UpdateDiveSitePage } from "./UpdateDiveSitePage";

// export { default as Nome } from "./File" ---> Prende l'esportazione predefinita (default) di ciascun file e la ri-esporta subito verso l'esterno come named export con un nome univoco.
// Permette di importare più pagine in App.jsx con un'unica riga pulita (import { HomePage, AboutPage, ... } from "./pages"), evitando lunghe liste di import ripetitivi (Node/Vite risolvono automaticamente index.js puntando alla cartella).
// è importante rinominarli perchè aggiungendo export default al componente, lo abbiamo rinominato default sotto il cofano.
