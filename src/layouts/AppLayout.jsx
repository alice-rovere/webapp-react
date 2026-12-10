import { Outlet } from "react-router";
import AppFooter from "./AppFooter";
import { ToastContainer, Slide } from "react-toastify";
import AppHeader from "./AppHeader";

export default function AppLayout() {
  return (
    //contenitore alto quanto la viewport disposto in colonna; pb solo su mobile per la navbar fissa in basso
    <div className="min-h-screen flex flex-col bg-canvas text-ink pb-18 md:pb-0">
      <AppHeader />
      {/* flex 1 dice di prendere tutto lo spazio verticale disponibile; parentesi tonde per la custom property */}
      <main className="relative flex-1 w-full bg-(image:--theme-background) bg-size-[240px_auto] bg-repeat">
        {/* qualsiasi elemento absolute dentro le pagine rimane confinato all'area di contenuto centrale (ancora di posizionamento)*/}
        <div className="relative w-full pb-8">
          {/* punto di innesto per le pagine componenti */}
          <Outlet />
        </div>
      </main>
      {/* customizzazione del toast */}
      <ToastContainer
        position="bottom-right"
        autoClose={2000}
        hideProgressBar
        theme="light"
        transition={Slide}
      />
      <AppFooter />
    </div>
  );
}
