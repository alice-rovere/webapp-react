import { Outlet } from "react-router";
import AppFooter from "./AppFooter";
import AppMobileNav from "./AppMobileNav";
import { ToastContainer, Slide } from "react-toastify";

export default function AppLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink pb-18 md:pb-0">
      <AppMobileNav />
      <main className="relative flex-1 w-full bg-[url('/images/background1.svg')] bg-size-[240px_auto] bg-repeat">
        <div className="relative">
          <Outlet />
        </div>
      </main>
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
