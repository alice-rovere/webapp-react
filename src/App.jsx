import { BrowserRouter, Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import DiveSitesPage from "./pages/DiveSitesPage";
import SingleDiveSitePage from "./pages/SingleDiveSitePage";

import NotFoundPage from "./pages/NotFoundPage";
import AppLayout from "./layouts/AppLayout";
import NewDiveSitePage from "./pages/NewDiveSitePage";
import UpdateDiveSitePage from "./pages/UpdateDiveSitePage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/dive-sites" element={<DiveSitesPage />} />
          <Route path="/dive-sites/:id" element={<SingleDiveSitePage />} />
          <Route path="/new-dive-site" element={<NewDiveSitePage />} />
          <Route
            path="/update-dive-site/:id"
            element={<UpdateDiveSitePage />}
          />

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
