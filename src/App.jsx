import { BrowserRouter, Route, Routes } from "react-router";
//importo in una sola riga grazie al BarrelFile nella cartella pages, index.js
import {
  AboutPage,
  DiveSitesPage,
  HomePage,
  LoginPage,
  NewDiveSitePage,
  NotFoundPage,
  SettingPage,
  SingleDiveSitePage,
  UpdateDiveSitePage,
} from "./pages";
import ProtectedRoute from "./routes/ProtectedRoute";
import AppLayout from "./layouts/AppLayout";

function App() {
  const secretPath = import.meta.env.VITE_SECRET_LOGIN_PATH;
  return (
    <BrowserRouter>
      <Routes>
        {/* //rotta wrapper per il layout condiviso */}
        <Route element={<AppLayout />}>
          {/* rotte standard */}
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/dive-sites" element={<DiveSitesPage />} />
          {/* rotta dinamica */}
          <Route path="/dive-sites/:id" element={<SingleDiveSitePage />} />
          {/* rotta wrapper per le rotte protette */}
          <Route element={<ProtectedRoute />}>
            <Route path="/new-dive-site" element={<NewDiveSitePage />} />
            <Route
              path="/update-dive-site/:id"
              element={<UpdateDiveSitePage />}
            />
            <Route path="/setting" element={<SettingPage />} />
          </Route>
          {/* rotta per la pagina di login nascosta nascosta */}
          <Route path={secretPath} element={<LoginPage />} />
          {/* rotta catch-all */}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
