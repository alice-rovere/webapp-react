import { Outlet } from "react-router";
import AppFooter from "./AppFooter";
import AppHeader from "./AppHeader";

export default function AppLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <AppHeader />
      {/* <main className="flex-1 w-full bg-[url('/images/background.svg')] bg-center bg-repeat">
        <Outlet />
      </main> */}
      <main className="relative flex-1 w-full bg-[url('/images/background1.svg')] bg-size-[240px_auto] bg-repeat">
        {/* <div className="pointer-events-none absolute inset-0 bg-canvas/75" /> */}
        <div className="relative">
          <Outlet />
        </div>
      </main>
      <AppFooter />
    </div>
  );
}
