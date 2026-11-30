import { Outlet } from "react-router";
import AppFooter from "./AppFooter";
import AppHeader from "./AppHeader";

export default function AppLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <AppHeader />
      <main className="relative flex-1 w-full bg-[url('/images/background1.svg')] bg-size-[240px_auto] bg-repeat">
        <div className="relative">
          <Outlet />
        </div>
      </main>
      <AppFooter />
    </div>
  );
}
