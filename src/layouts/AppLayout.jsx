import { Outlet } from "react-router";
import AppFooter from "./AppFooter";
import AppMobileNav from "./AppMobileNav";

export default function AppLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink pb-18 md:pb-0">
      <AppMobileNav />
      <main className="relative flex-1 w-full bg-[url('/images/background1.svg')] bg-size-[240px_auto] bg-repeat">
        <div className="relative">
          <Outlet />
        </div>
      </main>
      <AppFooter />
    </div>
  );
}
